import React from "react";
import { Recording } from "../../api/types";
import { formatDate, formatDuration } from "../../utils/format";

type RecordingDetailProps = {
  recording: Recording | null;
  isLoading: boolean;
  error?: string | null;
};

export function RecordingDetail({
  recording,
  isLoading,
  error
}: RecordingDetailProps) {
  if (isLoading) {
    return <div className="panel-section">Loading details...</div>;
  }

  if (error) {
    return <div className="panel-section error-text">{error}</div>;
  }

  if (!recording) {
    return (
      <div className="panel-section">
        Select a recording to see details.
      </div>
    );
  }

  return (
    <div className="panel-section">
      <h2>{recording.title}</h2>
      <p className="recording-meta">
        {recording.speaker} · {formatDuration(recording.durationMinutes)}
      </p>
      <p className="recording-meta">
        Status: <strong>{recording.status}</strong> · Created{" "}
        {formatDate(recording.createdAt)}
      </p>
      {recording.notes ? (
        <p className="recording-notes">{recording.notes}</p>
      ) : (
        <p className="muted-text">No notes yet.</p>
      )}
      {recording.isFavorite && (
        <div className="favorite-pill">Favorite</div>
      )}
    </div>
  );
}
