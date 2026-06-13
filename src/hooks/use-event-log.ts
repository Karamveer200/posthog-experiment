"use client";

import { useCallback, useEffect, useState } from "react";
import { EVENT_LOG_DISPATCH, type EventLogEntry } from "@/lib/posthog/events";

const MAX_ENTRIES = 50;

export function useEventLog() {
  const [entries, setEntries] = useState<EventLogEntry[]>([]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<EventLogEntry>).detail;
      setEntries((prev) => [detail, ...prev].slice(0, MAX_ENTRIES));
    };

    window.addEventListener(EVENT_LOG_DISPATCH, handler);
    return () => window.removeEventListener(EVENT_LOG_DISPATCH, handler);
  }, []);

  const clearLog = useCallback(() => setEntries([]), []);

  return { entries, clearLog };
}
