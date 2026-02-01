using FullStackInterview.Api.Dtos;
using FullStackInterview.Api.Models;

namespace FullStackInterview.Api.Mappings;

public static class RecordingMappings
{
    public static RecordingDto ToDto(this Recording recording)
    {
        return new RecordingDto(
            recording.Id,
            recording.Title,
            recording.Speaker,
            recording.DurationMinutes,
            recording.Status,
            recording.IsFavorite,
            recording.Notes,
            recording.CreatedAt);
    }

    public static Recording FromCreate(
        RecordingCreateDto dto,
        Guid id,
        DateTimeOffset createdAt)
    {
        return new Recording
        {
            Id = id,
            Title = dto.Title.Trim(),
            Speaker = dto.Speaker.Trim(),
            DurationMinutes = dto.DurationMinutes,
            Status = dto.Status,
            IsFavorite = dto.IsFavorite,
            Notes = string.IsNullOrWhiteSpace(dto.Notes) ? null : dto.Notes.Trim(),
            CreatedAt = createdAt
        };
    }

    public static Recording ApplyUpdate(this Recording existing, RecordingUpdateDto dto)
    {
        return new Recording
        {
            Id = existing.Id,
            Title = dto.Title.Trim(),
            Speaker = dto.Speaker.Trim(),
            DurationMinutes = dto.DurationMinutes,
            Status = dto.Status,
            IsFavorite = dto.IsFavorite,
            Notes = string.IsNullOrWhiteSpace(dto.Notes) ? null : dto.Notes.Trim(),
            CreatedAt = existing.CreatedAt
        };
    }
}
