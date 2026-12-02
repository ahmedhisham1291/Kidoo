import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  addUsage,
  dayKey,
  grantExtra as grantExtraFor,
  isDailyLimit,
  isTimeUp,
  parseUsage,
  secondsLeft,
  type DailyLimit,
  type Usage,
} from '@fanoos/core';

const LIMIT_KEY = 'fanoos.screenTime.limit.v1';
const USAGE_KEY = 'fanoos.screenTime.usage.v1';
/** How often active time is counted and saved. */
const TICK_MS = 10_000;

interface ScreenTimeValue {
  readonly limit: DailyLimit;
  readonly setLimit: (limit: DailyLimit) => void;
  /** Seconds used today. */
  readonly usedSeconds: number;
  /** Seconds left today, or null when there is no limit. */
  readonly leftSeconds: number | null;
  readonly timeUp: boolean;
  readonly grantExtra: () => void;
}

const ScreenTimeContext = createContext<ScreenTimeValue>({
  limit: 0,
  setLimit: () => undefined,
  usedSeconds: 0,
  leftSeconds: null,
  timeUp: false,
  grantExtra: () => undefined,
});

function readJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

function save(usage: Usage) {
  AsyncStorage.setItem(USAGE_KEY, JSON.stringify(usage)).catch(() => undefined);
}

/**
 * Counts time while the app is open and in front, per local day, on this device only. When the
 * parent's daily limit is reached the app shows a friendly "time for a break" screen.
 */
export function ScreenTimeProvider({ children }: { readonly children: ReactNode }) {
  const [limit, setLimitState] = useState<DailyLimit>(0);
  const [usage, setUsage] = useState<Usage>(() => parseUsage(null, dayKey(new Date())));
  const [day, setDay] = useState(() => dayKey(new Date()));
  const active = useRef(AppState.currentState === 'active');

  useEffect(() => {
    Promise.all([AsyncStorage.getItem(LIMIT_KEY), AsyncStorage.getItem(USAGE_KEY)])
      .then(([rawLimit, rawUsage]) => {
        const parsedLimit = rawLimit === null ? 0 : Number(rawLimit);
        if (isDailyLimit(parsedLimit)) setLimitState(parsedLimit);
        setUsage(parseUsage(readJson(rawUsage), dayKey(new Date())));
      })
      .catch(() => undefined);

    const sub = AppState.addEventListener('change', (state) => {
      active.current = state === 'active';
    });
    const timer = setInterval(() => {
      const today = dayKey(new Date());
      setDay(today);
      if (!active.current) return;
      setUsage((u) => {
        const next = addUsage(u, today, TICK_MS / 1000);
        save(next);
        return next;
      });
    }, TICK_MS);
    return () => {
      sub.remove();
      clearInterval(timer);
    };
  }, []);

  const setLimit = useCallback((next: DailyLimit) => {
    setLimitState(next);
    AsyncStorage.setItem(LIMIT_KEY, String(next)).catch(() => undefined);
  }, []);

  const grantExtra = useCallback(() => {
    setUsage((u) => {
      const next = grantExtraFor(u, dayKey(new Date()));
      save(next);
      return next;
    });
  }, []);

  const value = useMemo<ScreenTimeValue>(
    () => ({
      limit,
      setLimit,
      usedSeconds: usage.day === day ? usage.seconds : 0,
      leftSeconds: secondsLeft(usage, day, limit),
      timeUp: isTimeUp(usage, day, limit),
      grantExtra,
    }),
    [limit, setLimit, usage, day, grantExtra],
  );
  return <ScreenTimeContext.Provider value={value}>{children}</ScreenTimeContext.Provider>;
}

export function useScreenTime(): ScreenTimeValue {
  return useContext(ScreenTimeContext);
}
