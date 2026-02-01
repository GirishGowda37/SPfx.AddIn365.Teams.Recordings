using System.Collections.Concurrent;
using FullStackInterview.Api.Models;

namespace FullStackInterview.Api.Data;

public sealed class InMemoryRecordingRepository : IRecordingRepository
{
    private readonly ConcurrentDictionary<Guid, Recording> _store = new();

    public InMemoryRecordingRepository()
    {
        foreach (var recording in SeedData.Create())
        {
            _store[recording.Id] = recording;
        }
    }

    public Task<IReadOnlyList<Recording>> GetAsync(
        RecordingQuery query,
        CancellationToken cancellationToken = default)
    {
        var filtered = ApplyFilters(_store.Values, query);
        var sorted = ApplySorting(filtered, query);
        var page = Math.Max(query.Page, 1);
        var pageSize = Math.Max(query.PageSize, 1);
        var results = sorted
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        return Task.FromResult<IReadOnlyList<Recording>>(results);
    }

    public Task<int> CountAsync(
        RecordingQuery query,
        CancellationToken cancellationToken = default)
    {
        var filtered = ApplyFilters(_store.Values, query);
        return Task.FromResult(filtered.Count());
    }

    public Task<Recording?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        _store.TryGetValue(id, out var recording);
        return Task.FromResult(recording);
    }

    public Task<IReadOnlyList<Recording>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return Task.FromResult<IReadOnlyList<Recording>>(_store.Values.ToList());
    }

    public Task AddAsync(Recording recording, CancellationToken cancellationToken = default)
    {
        _store[recording.Id] = recording;
        return Task.CompletedTask;
    }

    public Task<bool> UpdateAsync(Recording recording, CancellationToken cancellationToken = default)
    {
        if (!_store.ContainsKey(recording.Id))
        {
            return Task.FromResult(false);
        }

        _store[recording.Id] = recording;
        return Task.FromResult(true);
    }

    public Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return Task.FromResult(_store.TryRemove(id, out _));
    }

    private static IEnumerable<Recording> ApplyFilters(
        IEnumerable<Recording> source,
        RecordingQuery query)
    {
        var results = source;

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var term = query.Search.Trim();
            results = results.Where(recording =>
                recording.Title.Contains(term, StringComparison.OrdinalIgnoreCase) ||
                recording.Speaker.Contains(term, StringComparison.OrdinalIgnoreCase) ||
                (!string.IsNullOrWhiteSpace(recording.Notes) &&
                 recording.Notes.Contains(term, StringComparison.OrdinalIgnoreCase)));
        }

        if (query.Status is not null)
        {
            results = results.Where(recording => recording.Status == query.Status);
        }

        return results;
    }

    private static IEnumerable<Recording> ApplySorting(
        IEnumerable<Recording> source,
        RecordingQuery query)
    {
        var sortBy = query.SortBy?.Trim().ToLowerInvariant();
        var descending = string.Equals(query.SortDir, "desc", StringComparison.OrdinalIgnoreCase);

        return sortBy switch
        {
            "title" => descending
                ? source.OrderByDescending(recording => recording.Title)
                : source.OrderBy(recording => recording.Title),
            "speaker" => descending
                ? source.OrderByDescending(recording => recording.Speaker)
                : source.OrderBy(recording => recording.Speaker),
            "duration" => descending
                ? source.OrderByDescending(recording => recording.DurationMinutes)
                : source.OrderBy(recording => recording.DurationMinutes),
            "status" => descending
                ? source.OrderByDescending(recording => recording.Status)
                : source.OrderBy(recording => recording.Status),
            _ => descending
                ? source.OrderByDescending(recording => recording.CreatedAt)
                : source.OrderBy(recording => recording.CreatedAt)
        };
    }
}
