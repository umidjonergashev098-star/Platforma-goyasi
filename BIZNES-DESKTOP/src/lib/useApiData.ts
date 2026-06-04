"use client";

import { useEffect, useState } from "react";
import { config } from "./config";

interface State<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Ma'lumotni yuklash hook'i.
 * - useMock=true bo'lsa: darhol mock qaytaradi (backend shart emas)
 * - useMock=false: loader() orqali real API'dan oladi
 */
export function useApiData<T>(loader: () => Promise<T>, mock: T): State<T> {
  const [state, setState] = useState<State<T>>({
    data: config.useMock ? mock : null,
    loading: !config.useMock,
    error: null,
  });

  useEffect(() => {
    if (config.useMock) return;
    let active = true;
    loader()
      .then((d) => active && setState({ data: d, loading: false, error: null }))
      .catch(
        (e) =>
          active &&
          setState({ data: mock, loading: false, error: String(e?.message ?? e) }),
      );
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}
