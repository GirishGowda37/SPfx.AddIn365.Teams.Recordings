using FullStackInterview.Api.Dtos;
using FullStackInterview.Api.Models;

namespace FullStackInterview.Api.Validation;

public static class RecordingValidator
{
    public static Dictionary<string, string[]> Validate(RecordingCreateDto dto, ApiSettings settings)
    {
        return ValidateCommon(dto.Title, dto.Speaker, dto.DurationMinutes, dto.Status, dto.Notes, settings);
    }

    public static Dictionary<string, string[]> Validate(RecordingUpdateDto dto, ApiSettings settings)
    {
        return ValidateCommon(dto.Title, dto.Speaker, dto.DurationMinutes, dto.Status, dto.Notes, settings);
    }

    private static Dictionary<string, string[]> ValidateCommon(
        string title,
        string speaker,
        int durationMinutes,
        RecordingStatus status,
        string? notes,
        ApiSettings settings)
    {
        var errors = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);

        if (string.IsNullOrWhiteSpace(title))
        {
            AddError(errors, nameof(RecordingCreateDto.Title), "Title is required.");
        }
        else if (title.Trim().Length > settings.MaxTitleLength)
        {
            AddError(errors, nameof(RecordingCreateDto.Title),
                $"Title must be {settings.MaxTitleLength} characters or less.");
        }

        if (string.IsNullOrWhiteSpace(speaker))
        {
            AddError(errors, nameof(RecordingCreateDto.Speaker), "Speaker is required.");
        }
        else if (speaker.Trim().Length > settings.MaxSpeakerLength)
        {
            AddError(errors, nameof(RecordingCreateDto.Speaker),
                $"Speaker must be {settings.MaxSpeakerLength} characters or less.");
        }

        if (durationMinutes <= 0 || durationMinutes > settings.MaxDurationMinutes)
        {
            AddError(errors, nameof(RecordingCreateDto.DurationMinutes),
                $"Duration must be between 1 and {settings.MaxDurationMinutes} minutes.");
        }

        if (!Enum.IsDefined(typeof(RecordingStatus), status))
        {
            AddError(errors, nameof(RecordingCreateDto.Status), "Status is invalid.");
        }

        if (!string.IsNullOrWhiteSpace(notes) && notes.Trim().Length > settings.MaxNotesLength)
        {
            AddError(errors, nameof(RecordingCreateDto.Notes),
                $"Notes must be {settings.MaxNotesLength} characters or less.");
        }

        return errors.ToDictionary(kvp => kvp.Key, kvp => kvp.Value.ToArray());
    }

    private static void AddError(
        IDictionary<string, List<string>> errors,
        string field,
        string message)
    {
        if (!errors.TryGetValue(field, out var list))
        {
            list = new List<string>();
            errors[field] = list;
        }

        list.Add(message);
    }
}
