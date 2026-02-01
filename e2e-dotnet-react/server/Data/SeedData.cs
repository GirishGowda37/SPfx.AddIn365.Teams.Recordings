using FullStackInterview.Api.Models;

namespace FullStackInterview.Api.Data;

public static class SeedData
{
    public static IReadOnlyList<Recording> Create()
    {
        var now = DateTimeOffset.UtcNow;
        return new List<Recording>
        {
            new()
            {
                Id = Guid.NewGuid(),
                Title = "ASP.NET Core middleware deep dive",
                Speaker = "Jordan Lee",
                DurationMinutes = 45,
                Status = RecordingStatus.Published,
                IsFavorite = true,
                Notes = "Pipeline order and short-circuiting.",
                CreatedAt = now.AddDays(-12)
            },
            new()
            {
                Id = Guid.NewGuid(),
                Title = "React hooks: state and effect",
                Speaker = "Taylor Reed",
                DurationMinutes = 38,
                Status = RecordingStatus.Published,
                IsFavorite = false,
                Notes = "Dependency arrays and cleanup.",
                CreatedAt = now.AddDays(-10)
            },
            new()
            {
                Id = Guid.NewGuid(),
                Title = "C# async and await patterns",
                Speaker = "Avery Morgan",
                DurationMinutes = 52,
                Status = RecordingStatus.Draft,
                IsFavorite = false,
                Notes = "Task composition and cancellation.",
                CreatedAt = now.AddDays(-8)
            },
            new()
            {
                Id = Guid.NewGuid(),
                Title = "React performance tuning",
                Speaker = "Chris Patel",
                DurationMinutes = 41,
                Status = RecordingStatus.Published,
                IsFavorite = true,
                Notes = "Memoization and rendering costs.",
                CreatedAt = now.AddDays(-6)
            },
            new()
            {
                Id = Guid.NewGuid(),
                Title = "REST API design basics",
                Speaker = "Morgan Silva",
                DurationMinutes = 34,
                Status = RecordingStatus.Published,
                IsFavorite = false,
                Notes = "Resource naming and status codes.",
                CreatedAt = now.AddDays(-5)
            },
            new()
            {
                Id = Guid.NewGuid(),
                Title = "Entity modeling exercises",
                Speaker = "Casey Nguyen",
                DurationMinutes = 29,
                Status = RecordingStatus.Draft,
                IsFavorite = false,
                Notes = "Relationships and constraints.",
                CreatedAt = now.AddDays(-3)
            },
            new()
            {
                Id = Guid.NewGuid(),
                Title = "Error handling strategies",
                Speaker = "Sydney Brown",
                DurationMinutes = 27,
                Status = RecordingStatus.Published,
                IsFavorite = false,
                Notes = "Problem details and retries.",
                CreatedAt = now.AddDays(-2)
            },
            new()
            {
                Id = Guid.NewGuid(),
                Title = "React form validation",
                Speaker = "Riley Bennett",
                DurationMinutes = 33,
                Status = RecordingStatus.Archived,
                IsFavorite = false,
                Notes = "Client-side and server-side checks.",
                CreatedAt = now.AddDays(-1)
            }
        };
    }
}
