using FullStackInterview.Api.Models;

namespace FullStackInterview.Api.Dtos;

public sealed record RecordingUpdateDto(
    string Title,
    string Speaker,
    int DurationMinutes,
    RecordingStatus Status,
    bool IsFavorite,
    string? Notes
);
