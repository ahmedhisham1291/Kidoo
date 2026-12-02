import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Section } from '@kidoo/core';
import { fetchSections, sanityConfigFrom } from '@kidoo/data';
import { parseSections } from '@kidoo/schemas';
import { bundledSections } from './sections';

const CACHE_KEY = 'kidoo.content.sections.v1';

// Public, read-only ids baked in at build time (EXPO_PUBLIC_*). No secrets ever reach the app.
const config = sanityConfigFrom(
  process.env.EXPO_PUBLIC_SANITY_PROJECT_ID,
  process.env.EXPO_PUBLIC_SANITY_DATASET,
);

const SectionsContext = createContext<readonly Section[]>([]);

/**
 * Content from the admin panel, shared by every screen on phone, web and TV.
 * Shows instantly from the device cache (or bundled starter content), then refreshes from the
 * CMS; if the network fails the child keeps what they had, so the app also works offline.
 */
export function ContentProvider({ children }: { readonly children: ReactNode }) {
  const [sections, setSections] = useState<readonly Section[]>(bundledSections);

  useEffect(() => {
    let active = true;
    let liveArrived = false;

    AsyncStorage.getItem(CACHE_KEY)
      .then((raw) => {
        if (!active || liveArrived || !raw) return;
        const cached = parseSections(JSON.parse(raw)).sections;
        if (cached.length > 0) setSections(cached);
      })
      .catch(() => undefined);

    if (config) {
      fetchSections(config, fetch)
        .then((live) => {
          if (!active) return;
          liveArrived = true;
          setSections(live);
          AsyncStorage.setItem(CACHE_KEY, JSON.stringify(live)).catch(() => undefined);
        })
        .catch(() => undefined);
    }

    return () => {
      active = false;
    };
  }, []);

  return <SectionsContext.Provider value={sections}>{children}</SectionsContext.Provider>;
}

export function useSections(): readonly Section[] {
  return useContext(SectionsContext);
}
