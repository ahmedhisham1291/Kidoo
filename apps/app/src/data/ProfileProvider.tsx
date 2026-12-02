import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isAgeGroup, type AgeGroup } from '@fanoos/core';

const STORAGE_KEY = 'fanoos.profile.ageGroup.v1';

interface ProfileValue {
  /** null until a parent has chosen; the app then shows the welcome screen. */
  readonly ageGroup: AgeGroup | null;
  readonly loaded: boolean;
  readonly setAgeGroup: (group: AgeGroup) => void;
}

const ProfileContext = createContext<ProfileValue>({
  ageGroup: null,
  loaded: false,
  setAgeGroup: () => undefined,
});

/**
 * The child's age group, chosen by a parent and kept on this device only. It is the only thing
 * we store about the child: no name, no birth date, no photo.
 */
export function ProfileProvider({ children }: { readonly children: ReactNode }) {
  const [ageGroup, setState] = useState<AgeGroup | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (isAgeGroup(stored)) setState(stored);
      })
      .catch(() => undefined)
      .finally(() => setLoaded(true));
  }, []);

  const setAgeGroup = useCallback((group: AgeGroup) => {
    setState(group);
    AsyncStorage.setItem(STORAGE_KEY, group).catch(() => undefined);
  }, []);

  const value = useMemo(() => ({ ageGroup, loaded, setAgeGroup }), [ageGroup, loaded, setAgeGroup]);
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile(): ProfileValue {
  return useContext(ProfileContext);
}

/** For screens shown after onboarding: falls back to the youngest group, never null. */
export function useAgeGroup(): AgeGroup {
  return useContext(ProfileContext).ageGroup ?? '3-5';
}
