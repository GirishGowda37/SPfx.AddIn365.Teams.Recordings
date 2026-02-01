using FullStackInterview.Api.Models;

namespace FullStackInterview.Api.Dtos;

public sealed record RecordingStatsDto(
    int Total,
    int Favorites,
    int Drafts,
    int Published,
    int Archived,
    int TotalMinutes)
{
    public static RecordingStatsDto From(IEnumerable<Recording> recordings)
    {
        var list = recordings.ToList();
        return new RecordingStatsDto(
            Total: list.Count,
            Favorites: list.Count(r => r.IsFavorite),
            Drafts: list.Count(r => r.Status == RecordingStatus.Draft),
            Published: list.Count(r => r.Status == RecordingStatus.Published),
            Archived: list.Count(r => r.Status == RecordingStatus.Archived),
            TotalMinutes: list.Sum(r => r.DurationMinutes)
        );
    }
}
