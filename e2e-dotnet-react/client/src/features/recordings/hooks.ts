import { useEffect, useMemo, useState } from "react";
import { getErrorMessage } from "../../api/client";
import {
  getRecording,
  getRecordingStats,
  getRecordings
} from "../../api/recordings";
import { PagedResponse, Recording, RecordingQuery, RecordingStats } from "../../api/types";

export function useRecordings(query: RecordingQuery) {
  const [data, setData] = useState<PagedResponse<Recording> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [refresh, setRefresh] = useState(0);

  const queryKey = useMemo(
    () =>
      [
        query.search ?? "",
        query.status ?? "",
        query.sortBy ?? "",
        query.sortDir ?? "",
        query.page,
        query.pageSize,
        refresh
      ].join("|"),
    [
      query.page,
      query.pageSize,
      query.search,
      query.sortBy,
      query.sortDir,
      query.status,
      refresh
    ]
  );

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);

    getRecordings(query)
      .then((response) => {
        if (!cancelled) {
          setData(response);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [queryKey]);

  const reload = () => setRefresh((value) => value + 1);

  return { data, error, isLoading, reload };
}

export function useRecording(id: string | null) {
  const [data, setData] = useState<Recording | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) {
      setData(null);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    getRecording(id)
      .then((response) => {
        if (!cancelled) {
          setData(response);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  return { data, error, isLoading };
}

export function useStats() {
  const [data, setData] = useState<RecordingStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    getRecordingStats()
      .then((response) => {
        if (!cancelled) {
          setData(response);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  const reload = () => setRefresh((value) => value + 1);

  return { data, error, isLoading, reload };
}
