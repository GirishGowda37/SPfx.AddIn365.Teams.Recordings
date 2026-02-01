namespace FullStackInterview.Api.Models;

public sealed class Recording
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Speaker { get; set; } = string.Empty;
    public int DurationMinutes { get; set; }
    public RecordingStatus Status { get; set; } = RecordingStatus.Draft;
    public bool IsFavorite { get; set; }
    public string? Notes { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
}
