using FullStackInterview.Api.Models;

namespace FullStackInterview.Api.Data;

public interface IRecordingRepository
{
    Task<IReadOnlyList<Recording>> GetAsync(RecordingQuery query, CancellationToken cancellationToken = default);
    Task<int> CountAsync(RecordingQuery query, CancellationToken cancellationToken = default);
    Task<Recording?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Recording>> GetAllAsync(CancellationToken cancellationToken = default);
    Task AddAsync(Recording recording, CancellationToken cancellationToken = default);
    Task<bool> UpdateAsync(Recording recording, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}
