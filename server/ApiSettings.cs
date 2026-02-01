namespace FullStackInterview.Api;

public sealed class ApiSettings
{
    public int DefaultPageSize { get; init; } = 10;
    public int MaxPageSize { get; init; } = 50;
    public int MaxTitleLength { get; init; } = 120;
    public int MaxSpeakerLength { get; init; } = 80;
    public int MaxNotesLength { get; init; } = 500;
    public int MaxDurationMinutes { get; init; } = 300;
}
