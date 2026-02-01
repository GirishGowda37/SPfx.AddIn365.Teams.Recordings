import { apiRequest } from "./client";
import {
  PagedResponse,
  Recording,
  RecordingCreate,
  RecordingQuery,
  RecordingStats,
  RecordingUpdate
} from "./types";

export function getRecordings(query: RecordingQuery) {
  const params = new URLSearchParams();

  if (query.search) {
    params.set("q", query.search);
  }

  if (query.status) {
    params.set("status", query.status);
  }

  if (query.sortBy) {
    params.set("sortBy", query.sortBy);
  }

  if (query.sortDir) {
    params.set("sortDir", query.sortDir);
  }

  params.set("page", query.page.toString());
  params.set("pageSize", query.pageSize.toString());

  const suffix = params.toString();
  return apiRequest<PagedResponse<Recording>>(
    `/api/recordings${suffix ? `?${suffix}` : ""}`
  );
}

export function getRecording(id: string) {
  return apiRequest<Recording>(`/api/recordings/${id}`);
}

export function createRecording(payload: RecordingCreate) {
  return apiRequest<Recording>("/api/recordings", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function updateRecording(id: string, payload: RecordingUpdate) {
  return apiRequest<Recording>(`/api/recordings/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export function deleteRecording(id: string) {
  return apiRequest<void>(`/api/recordings/${id}`, {
    method: "DELETE"
  });
}

export function getRecordingStats() {
  return apiRequest<RecordingStats>("/api/recordings/stats");
}
