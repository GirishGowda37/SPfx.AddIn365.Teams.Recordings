using FullStackInterview.Api;
using FullStackInterview.Api.Data;
using FullStackInterview.Api.Dtos;
using FullStackInterview.Api.Mappings;
using FullStackInterview.Api.Models;
using FullStackInterview.Api.Validation;

var builder = WebApplication.CreateBuilder(args);

var apiSettings = builder.Configuration.GetSection("Api").Get<ApiSettings>() ?? new ApiSettings();
builder.Services.AddSingleton(apiSettings);
builder.Services.AddSingleton<IRecordingRepository, InMemoryRecordingRepository>();
builder.Services.AddSingleton(TimeProvider.System);

var allowedOrigins = builder.Configuration
    .GetSection("Cors:Origins")
    .Get<string[]>() ?? new[] { "http://localhost:5173" };

builder.Services.AddCors(options =>
{
    options.AddPolicy("client", policy =>
        policy.WithOrigins(allowedOrigins)
            .AllowAnyHeader()
            .AllowAnyMethod());
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        var problem = Results.Problem(
            "An unexpected error occurred.",
            statusCode: StatusCodes.Status500InternalServerError);
        await problem.ExecuteAsync(context);
    });
});

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
else
{
    app.UseHttpsRedirection();
}
app.UseCors("client");

app.MapGet("/", () => Results.Ok(new { name = "FullStackInterview.Api", status = "Running" }));

var group = app.MapGroup("/api/recordings");

group.MapGet("/", async (
        string? q,
        RecordingStatus? status,
        string? sortBy,
        string? sortDir,
        int page,
        int pageSize,
        IRecordingRepository repository,
        ApiSettings settings,
        CancellationToken cancellationToken) =>
    {
        var normalizedPage = page < 1 ? 1 : page;
        var normalizedPageSize = pageSize <= 0
            ? settings.DefaultPageSize
            : Math.Min(pageSize, settings.MaxPageSize);

        var query = new RecordingQuery
        {
            Search = q,
            Status = status,
            SortBy = sortBy,
            SortDir = sortDir,
            Page = normalizedPage,
            PageSize = normalizedPageSize
        };

        var items = await repository.GetAsync(query, cancellationToken);
        var total = await repository.CountAsync(query, cancellationToken);
        var dtoItems = items.Select(recording => recording.ToDto()).ToList();

        return Results.Ok(PagedResponse<RecordingDto>.Create(
            dtoItems,
            normalizedPage,
            normalizedPageSize,
            total));
    })
    .Produces<PagedResponse<RecordingDto>>(StatusCodes.Status200OK);

group.MapGet("/stats", async (
        IRecordingRepository repository,
        CancellationToken cancellationToken) =>
    {
        var all = await repository.GetAllAsync(cancellationToken);
        return Results.Ok(RecordingStatsDto.From(all));
    })
    .Produces<RecordingStatsDto>(StatusCodes.Status200OK);

group.MapGet("/{id:guid}", async (
        Guid id,
        IRecordingRepository repository,
        CancellationToken cancellationToken) =>
    {
        var recording = await repository.GetByIdAsync(id, cancellationToken);
        return recording is null
            ? Results.NotFound()
            : Results.Ok(recording.ToDto());
    })
    .Produces<RecordingDto>(StatusCodes.Status200OK)
    .Produces(StatusCodes.Status404NotFound);

group.MapPost("/", async (
        RecordingCreateDto dto,
        IRecordingRepository repository,
        ApiSettings settings,
        TimeProvider timeProvider,
        CancellationToken cancellationToken) =>
    {
        var errors = RecordingValidator.Validate(dto, settings);
        if (errors.Count > 0)
        {
            return Results.ValidationProblem(errors);
        }

        var recording = RecordingMappings.FromCreate(dto, Guid.NewGuid(), timeProvider.GetUtcNow());
        await repository.AddAsync(recording, cancellationToken);
        return Results.Created($"/api/recordings/{recording.Id}", recording.ToDto());
    })
    .Produces<RecordingDto>(StatusCodes.Status201Created)
    .Produces(StatusCodes.Status400BadRequest);

group.MapPut("/{id:guid}", async (
        Guid id,
        RecordingUpdateDto dto,
        IRecordingRepository repository,
        ApiSettings settings,
        CancellationToken cancellationToken) =>
    {
        var errors = RecordingValidator.Validate(dto, settings);
        if (errors.Count > 0)
        {
            return Results.ValidationProblem(errors);
        }

        var existing = await repository.GetByIdAsync(id, cancellationToken);
        if (existing is null)
        {
            return Results.NotFound();
        }

        var updated = existing.ApplyUpdate(dto);
        await repository.UpdateAsync(updated, cancellationToken);
        return Results.Ok(updated.ToDto());
    })
    .Produces<RecordingDto>(StatusCodes.Status200OK)
    .Produces(StatusCodes.Status404NotFound)
    .Produces(StatusCodes.Status400BadRequest);

group.MapDelete("/{id:guid}", async (
        Guid id,
        IRecordingRepository repository,
        CancellationToken cancellationToken) =>
    {
        var removed = await repository.DeleteAsync(id, cancellationToken);
        return removed ? Results.NoContent() : Results.NotFound();
    })
    .Produces(StatusCodes.Status204NoContent)
    .Produces(StatusCodes.Status404NotFound);

app.Run();
