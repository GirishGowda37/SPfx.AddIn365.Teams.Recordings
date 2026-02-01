import React from "react";
import { Recording } from "../../api/types";
import { formatDate, formatDuration } from "../../utils/format";

type RecordingListProps = {
  items: Recording[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
};

export function RecordingList({
  items,
  selectedId,
  onSelect,
  onDelete
}: RecordingListProps) {
  if (items.length === 0) {
    return <div className="empty-state">No recordings yet.</div>;
  }

  return (
    <ul className="recording-list">
      {items.map((recording) => (
        <li
          key={recording.id}
          className={
            recording.id === selectedId
              ? "recording-item recording-item--active"
              : "recording-item"
          }
        >
          <button
            type="button"
            className="recording-summary"
            onClick={() => onSelect(recording.id)}
          >
            <div>
              <h3>{recording.title}</h3>
              <p className="recording-meta">
                {recording.speaker} · {formatDuration(recording.durationMinutes)}
              </p>
            </div>
            <div className="recording-tags">
              <span className={`tag tag--${recording.status.toLowerCase()}`}>
                {recording.status}
              </span>
              <span>{formatDate(recording.createdAt)}</span>
            </div>
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => onDelete(recording.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
