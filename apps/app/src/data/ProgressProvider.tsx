import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { parseProgress, recordStars, totalStars, type Progress, type Stars } from '@fanoos/core';

const STORAGE_KEY = 'fanoos.progress.v1';

interface ProgressValue {
  readonly totalStars: number;
  readonly starsFor: (lessonId: string) => Stars;
  readonly record: (lessonId: string, stars: Stars) => void;
}

const ProgressContext = createContext<ProgressValue>({
  totalStars: 0,
  starsFor: () => 0,
  record: () => undefined,
});

/** Best stars per lesson, saved on this device only. Nothing about the child is sent anywhere. */
export function ProgressProvider({ children }: { readonly children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>({});

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setProgress((current) => ({ ...parseProgress(JSON.parse(raw)), ...current }));
      })
      .catch(() => undefined);
  }, []);

  const record = useCallback((lessonId: string, stars: Stars) => {
    setProgress((current) => {
      const next = recordStars(current, lessonId, stars);
      if (next !== current)
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  }, []);

  const value = useMemo<ProgressValue>(
    () => ({
      totalStars: totalStars(progress),
      starsFor: (id) => progress[id] ?? 0,
      record,
    }),
    [progress, record],
  );
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressValue {
  return useContext(ProgressContext);
}
