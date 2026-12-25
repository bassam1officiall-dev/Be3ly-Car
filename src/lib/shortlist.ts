"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "b3_shortlist_ids_v1";

export function useShortlist() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedIds(parsed.filter((item): item is string => typeof item === "string"));
        }
      }
    } catch {
      setSavedIds([]);
    } finally {
      setHydrated(true);
    }
  }, []);

  const toggleSave = useCallback((carId: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(carId);
      const next = exists ? prev.filter((id) => id !== carId) : [...prev, carId];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const isSaved = useCallback((carId: string) => savedIds.includes(carId), [savedIds]);

  return { savedIds, hydrated, toggleSave, isSaved };
}
