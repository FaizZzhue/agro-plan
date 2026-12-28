"use client";

import { useCallback, useEffect, useState } from "react";
import type { ApiResult } from "@/lib/api-client";

export function useApiQuery<T>(fetcher: () => Promise<ApiResult<T>>, initialData: T) {
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await fetcher();
    if (!result.ok) {
      setError(result.error);
    } else {
      setData(result.data);
    }
    setLoading(false);
  }, [fetcher]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { data, setData, loading, error, setError, reload };
}
