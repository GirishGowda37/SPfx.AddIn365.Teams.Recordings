using FullStackInterview.Api.Models;

namespace FullStackInterview.Api.Data;

public sealed class RecordingQuery
{
    public string? Search { get; init; }
    public RecordingStatus? Status { get; init; }
    public string? SortBy { get; init; }
    public string? SortDir { get; init; }
    public int Page { get; init; } = 1;
    public int PageSize { get; init; } = 10;
}
