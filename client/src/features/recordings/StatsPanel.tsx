import React from "react";
import { RecordingStats } from "../../api/types";
import { formatDuration } from "../../utils/format";

type StatsPanelProps = {
  stats: RecordingStats | null;
  isLoading: boolean;
  error?: string | null;
};

export function StatsPanel({ stats, isLoading, error }: StatsPanelProps) {
  if (isLoading) {
    return <div className="stats-panel">Loading stats...</div>;
  }

  if (error) {
    return <div className="stats-panel error-text">{error}</div>;
  }

  if (!stats) {
    return <div className="stats-panel">No stats available.</div>;
  }

  return (
    <div className="stats-panel">
      <div>
        <span className="stat-label">Total</span>
        <span className="stat-value">{stats.total}</span>
      </div>
      <div>
        <span className="stat-label">Favorites</span>
        <span className="stat-value">{stats.favorites}</span>
      </div>
      <div>
        <span className="stat-label">Drafts</span>
        <span className="stat-value">{stats.drafts}</span>
      </div>
      <div>
        <span className="stat-label">Published</span>
        <span className="stat-value">{stats.published}</span>
      </div>
      <div>
        <span className="stat-label">Archived</span>
        <span className="stat-value">{stats.archived}</span>
      </div>
      <div>
        <span className="stat-label">Total time</span>
        <span className="stat-value">
          {formatDuration(stats.totalMinutes)}
        </span>
      </div>
    </div>
  );
}
