import React, { useMemo, useReducer, useState } from "react";
import { getErrorMessage } from "./api/client";
import { deleteRecording } from "./api/recordings";
import { RecordingQuery, RecordingStatus } from "./api/types";
import { ErrorBanner } from "./components/ErrorBanner";
import { LoadingState } from "./components/LoadingState";
import { RecordingDetail } from "./features/recordings/RecordingDetail";
import { RecordingForm } from "./features/recordings/RecordingForm";
import { RecordingList } from "./features/recordings/RecordingList";
import { StatsPanel } from "./features/recordings/StatsPanel";
import {
  useRecording,
  useRecordings,
  useStats
} from "./features/recordings/hooks";

type QueryState = {
  search: string;
  status: RecordingStatus | "All";
  sortBy: RecordingQuery["sortBy"];
  sortDir: RecordingQuery["sortDir"];
  page: number;
  pageSize: number;
};

type QueryAction =
  | { type: "search"; value: string }
  | { type: "status"; value: RecordingStatus | "All" }
  | { type: "sortBy"; value: QueryState["sortBy"] }
  | { type: "sortDir"; value: QueryState["sortDir"] }
  | { type: "page"; value: number }
  | { type: "pageSize"; value: number }
  | { type: "resetPage" };

const initialQuery: QueryState = {
  search: "",
  status: "All",
  sortBy: "createdAt",
  sortDir: "desc",
  page: 1,
  pageSize: 10
};

function queryReducer(state: QueryState, action: QueryAction): QueryState {
  switch (action.type) {
    case "search":
      return { ...state, search: action.value, page: 1 };
    case "status":
      return { ...state, status: action.value, page: 1 };
    case "sortBy":
      return { ...state, sortBy: action.value, page: 1 };
    case "sortDir":
      return { ...state, sortDir: action.value, page: 1 };
    case "page":
      return { ...state, page: action.value };
    case "pageSize":
      return { ...state, pageSize: action.value, page: 1 };
    case "resetPage":
      return { ...state, page: 1 };
    default:
      return state;
  }
}

const statusOptions: Array<QueryState["status"]> = [
  "All",
  "Draft",
  "Published",
  "Archived"
];

const sortByOptions: Array<{ value: QueryState["sortBy"]; label: string }> = [
  { value: "createdAt", label: "Created" },
  { value: "title", label: "Title" },
  { value: "speaker", label: "Speaker" },
  { value: "duration", label: "Duration" },
  { value: "status", label: "Status" }
];

const sortDirOptions: Array<{ value: QueryState["sortDir"]; label: string }> = [
  { value: "desc", label: "Desc" },
  { value: "asc", label: "Asc" }
];

export default function App() {
  const [queryState, dispatch] = useReducer(queryReducer, initialQuery);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const query = useMemo<RecordingQuery>(
    () => ({
      search: queryState.search.trim() || undefined,
      status: queryState.status === "All" ? undefined : queryState.status,
      sortBy: queryState.sortBy,
      sortDir: queryState.sortDir,
      page: queryState.page,
      pageSize: queryState.pageSize
    }),
    [queryState]
  );

  const {
    data: recordings,
    error: recordingsError,
    isLoading: recordingsLoading,
    reload: reloadRecordings
  } = useRecordings(query);

  const {
    data: stats,
    error: statsError,
    isLoading: statsLoading,
    reload: reloadStats
  } = useStats();

  const {
    data: selectedRecording,
    error: selectedError,
    isLoading: selectedLoading
  } = useRecording(selectedId);

  const handleSaved = (recording: { id: string }) => {
    setSelectedId(recording.id);
    dispatch({ type: "resetPage" });
    reloadRecordings();
    reloadStats();
  };

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Delete this recording? This cannot be undone."
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteRecording(id);
      if (selectedId === id) {
        setSelectedId(null);
      }
      reloadRecordings();
      reloadStats();
    } catch (err) {
      window.alert(getErrorMessage(err));
    }
  };

  const page = recordings?.page ?? queryState.page;
  const totalPages = recordings?.totalPages ?? 1;

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Recording Manager</h1>
          <p>Practice .NET + React patterns with a real workflow.</p>
        </div>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setSelectedId(null)}
        >
          New recording
        </button>
      </header>

      <StatsPanel stats={stats} isLoading={statsLoading} error={statsError} />

      <div className="content-grid">
        <section className="panel">
          <div className="filters">
            <label>
              Search
              <input
                type="search"
                value={queryState.search}
                onChange={(event) =>
                  dispatch({ type: "search", value: event.target.value })
                }
                placeholder="Title, speaker, notes"
              />
            </label>
            <label>
              Status
              <select
                value={queryState.status}
                onChange={(event) =>
                  dispatch({
                    type: "status",
                    value: event.target.value as QueryState["status"]
                  })
                }
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Sort by
              <select
                value={queryState.sortBy}
                onChange={(event) =>
                  dispatch({
                    type: "sortBy",
                    value: event.target.value as QueryState["sortBy"]
                  })
                }
              >
                {sortByOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Direction
              <select
                value={queryState.sortDir}
                onChange={(event) =>
                  dispatch({
                    type: "sortDir",
                    value: event.target.value as QueryState["sortDir"]
                  })
                }
              >
                {sortDirOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Page size
              <select
                value={queryState.pageSize}
                onChange={(event) =>
                  dispatch({
                    type: "pageSize",
                    value: Number(event.target.value)
                  })
                }
              >
                {[5, 10, 20, 50].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {recordingsError && <ErrorBanner message={recordingsError} />}
          {recordingsLoading && <LoadingState label="Loading recordings..." />}

          {recordings && (
            <RecordingList
              items={recordings.items}
              selectedId={selectedId}
              onSelect={(id) => setSelectedId(id)}
              onDelete={handleDelete}
            />
          )}

          <div className="pagination">
            <button
              type="button"
              className="secondary-button"
              onClick={() => dispatch({ type: "page", value: page - 1 })}
              disabled={page <= 1}
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              className="secondary-button"
              onClick={() => dispatch({ type: "page", value: page + 1 })}
              disabled={page >= totalPages}
            >
              Next
            </button>
          </div>
        </section>

        <section className="panel">
          <RecordingDetail
            recording={selectedRecording}
            isLoading={selectedLoading}
            error={selectedError}
          />
          <RecordingForm
            initial={selectedRecording}
            onSaved={handleSaved}
            onCancel={() => setSelectedId(null)}
          />
        </section>
      </div>
    </div>
  );
}
