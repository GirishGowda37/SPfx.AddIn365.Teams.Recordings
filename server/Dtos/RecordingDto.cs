using FullStackInterview.Api.Models;

namespace FullStackInterview.Api.Dtos;

public sealed record RecordingDto(
    Guid Id,
    string Title,
    string Speaker,
    int DurationMinutes,
    RecordingStatus Status,
    bool IsFavorite,
    string? Notes,
    DateTimeOffset CreatedAt
);
