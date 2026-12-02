import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Lesson, Section } from '@fanoos/core';
import {
  FANOOS_SANITY,
  fetchLessons,
  fetchSections,
  sanityConfigFrom,
  type SanityConfig,
} from '@fanoos/data';
import { parseLessons, parseSections } from '@fanoos/schemas';
import { bundledSections } from './sections';

// Public, read-only ids. EXPO_PUBLIC_* can point a build at another project (e.g. a test one).
const config = sanityConfigFrom(
  process.env.EXPO_PUBLIC_SANITY_PROJECT_ID || FANOOS_SANITY.projectId,
  process.env.EXPO_PUBLIC_SANITY_DATASET || FANOOS_SANITY.dataset,
);

interface Content {
  readonly sections: readonly Section[];
  readonly lessons: readonly Lesson[];
}

const ContentContext = createContext<Content>({ sections: [], lessons: [] });

/**
 * Cache-first, then live: show what the device already has (works offline), refresh from the
 * admin panel, and keep the last good copy if the network fails.
 */
function useCachedList<T>(
  cacheKey: string,
  initial: readonly T[],
  parse: (raw: unknown) => T[],
  load: ((c: SanityConfig) => Promise<T[]>) | null,
): readonly T[] {
  const [items, setItems] = useState<readonly T[]>(initial);
  useEffect(() => {
    let active = true;
    let liveArrived = false;
    AsyncStorage.getItem(cacheKey)
      .then((raw) => {
        if (!active || liveArrived || !raw) return;
        const cached = parse(JSON.parse(raw));
        if (cached.length > 0) setItems(cached);
      })
      .catch(() => undefined);
    if (config && load) {
      load(config)
        .then((live) => {
          if (!active) return;
          liveArrived = true;
          // An empty admin panel (a brand-new project) keeps the bundled starter content.
          if (live.length === 0) return;
          setItems(live);
          AsyncStorage.setItem(cacheKey, JSON.stringify(live)).catch(() => undefined);
        })
        .catch(() => undefined);
    }
    return () => {
      active = false;
    };
  }, [cacheKey, parse, load]);
  return items;
}

const parseSectionList = (raw: unknown) => parseSections(raw).sections;
const parseLessonList = (raw: unknown) => parseLessons(raw).items;
const loadSections = (c: SanityConfig) => fetchSections(c, fetch);
const loadLessons = (c: SanityConfig) => fetchLessons(c, fetch);
const noLessons: readonly Lesson[] = [];

/** Content from the admin panel, shared by every screen on phone, web and TV. */
export function ContentProvider({ children }: { readonly children: ReactNode }) {
  const sections = useCachedList(
    'fanoos.content.sections.v1',
    bundledSections,
    parseSectionList,
    loadSections,
  );
  const lessons = useCachedList(
    'fanoos.content.lessons.v1',
    noLessons,
    parseLessonList,
    loadLessons,
  );
  return (
    <ContentContext.Provider value={{ sections, lessons }}>{children}</ContentContext.Provider>
  );
}

export function useSections(): readonly Section[] {
  return useContext(ContentContext).sections;
}

export function useLessons(): readonly Lesson[] {
  return useContext(ContentContext).lessons;
}
