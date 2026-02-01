import React, { useEffect, useState } from "react";
import { ApiError, getValidationErrors } from "../../api/client";
import { createRecording, updateRecording } from "../../api/recordings";
import { Recording, RecordingCreate, RecordingStatus } from "../../api/types";

type RecordingFormProps = {
  initial?: Recording | null;
  onSaved: (recording: Recording) => void;
  onCancel?: () => void;
};

const statusOptions: RecordingStatus[] = ["Draft", "Published", "Archived"];

export function RecordingForm({
  initial,
  onSaved,
  onCancel
}: RecordingFormProps) {
  const [title, setTitle] = useState("");
  const [speaker, setSpeaker] = useState("");
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [status, setStatus] = useState<RecordingStatus>("Draft");
  const [isFavorite, setIsFavorite] = useState(false);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]> | undefined>();
  const [isSaving, setSaving] = useState(false);

  useEffect(() => {
    setTitle(initial?.title ?? "");
    setSpeaker(initial?.speaker ?? "");
    setDurationMinutes(initial?.durationMinutes ?? 30);
    setStatus(initial?.status ?? "Draft");
    setIsFavorite(initial?.isFavorite ?? false);
    setNotes(initial?.notes ?? "");
    setError(null);
    setFieldErrors(undefined);
  }, [initial?.id]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setFieldErrors(undefined);

    const payload: RecordingCreate = {
      title,
      speaker,
      durationMinutes,
      status,
      isFavorite,
      notes: notes || null
    };

    try {
      const saved = initial
        ? await updateRecording(initial.id, payload)
        : await createRecording(payload);
      onSaved(saved);
    } catch (err) {
      const validationErrors = getValidationErrors(err);
      if (validationErrors) {
        setFieldErrors(validationErrors);
      }

      const message = err instanceof ApiError ? err.message : "Unable to save.";
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="recording-form" onSubmit={handleSubmit}>
      <div className="panel-section">
        <div className="panel-header">
          <h2>{initial ? "Edit recording" : "New recording"}</h2>
          {initial && (
            <button
              type="button"
              className="secondary-button"
              onClick={onCancel}
            >
              Create new
            </button>
          )}
        </div>

        {error && <div className="error-text">{error}</div>}

        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. React hooks refresher"
          />
          {fieldErrors?.Title && (
            <span className="field-error">{fieldErrors.Title.join(", ")}</span>
          )}
        </label>

        <label>
          Speaker
          <input
            type="text"
            value={speaker}
            onChange={(event) => setSpeaker(event.target.value)}
            placeholder="Name or channel"
          />
          {fieldErrors?.Speaker && (
            <span className="field-error">
              {fieldErrors.Speaker.join(", ")}
            </span>
          )}
        </label>

        <div className="form-row">
          <label>
            Duration (minutes)
            <input
              type="number"
              min={1}
              max={300}
              value={durationMinutes}
              onChange={(event) =>
                setDurationMinutes(Number(event.target.value) || 0)
              }
            />
            {fieldErrors?.DurationMinutes && (
              <span className="field-error">
                {fieldErrors.DurationMinutes.join(", ")}
              </span>
            )}
          </label>

          <label>
            Status
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as RecordingStatus)
              }
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldErrors?.Status && (
              <span className="field-error">
                {fieldErrors.Status.join(", ")}
              </span>
            )}
          </label>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={isFavorite}
            onChange={(event) => setIsFavorite(event.target.checked)}
          />
          Mark as favorite
        </label>

        <label>
          Notes
          <textarea
            rows={4}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Optional notes for follow-up."
          />
          {fieldErrors?.Notes && (
            <span className="field-error">{fieldErrors.Notes.join(", ")}</span>
          )}
        </label>

        <button type="submit" className="primary-button" disabled={isSaving}>
          {isSaving ? "Saving..." : initial ? "Save changes" : "Add recording"}
        </button>
      </div>
    </form>
  );
}
