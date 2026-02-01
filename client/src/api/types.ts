export type RecordingStatus = "Draft" | "Published" | "Archived";

export interface Recording {
  id: string;
  title: string;
  speaker: string;
  durationMinutes: number;
  status: RecordingStatus;
  isFavorite: boolean;
  notes?: string | null;
  createdAt: string;
}

export interface RecordingCreate {
  title: string;
  speaker: string;
  durationMinutes: number;
  status: RecordingStatus;
  isFavorite: boolean;
  notes?: string | null;
}

export interface RecordingUpdate {
  title: string;
  speaker: string;
  durationMinutes: number;
  status: RecordingStatus;
  isFavorite: boolean;
  notes?: string | null;
}

export interface RecordingStats {
  total: number;
  favorites: number;
  drafts: number;
  published: number;
  archived: number;
  totalMinutes: number;
}

export interface PagedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface RecordingQuery {
  search?: string;
  status?: RecordingStatus;
  sortBy?: "createdAt" | "title" | "speaker" | "duration" | "status";
  sortDir?: "asc" | "desc";
  page: number;
  pageSize: number;
}
