import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Platform, View, useWindowDimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  DEFAULT_LANGUAGE,
  directionOf,
  isLanguage,
  otherLanguage,
  translate,
  type Direction,
  type Language,
  type MessageKey,
} from '@fanoos/i18n';
import { typeFor, uiScaleForWidth } from '@fanoos/ui';
import { applyDocumentLanguage } from './documentLanguage';

const STORAGE_KEY = 'fanoos.language';

interface LanguageContextValue {
  readonly language: Language;
  readonly direction: Direction;
  readonly type: ReturnType<typeof typeFor>;
  /** 1 on phones and laptops, larger on TVs and very wide screens. */
  readonly scale: number;
  readonly t: (key: MessageKey) => string;
  readonly toggleLanguage: () => void;
  readonly setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Holds the app language (Arabic by default), remembers the family's choice on the device,
 * and lays the whole app out right-to-left for Arabic.
 */
export function LanguageProvider({ children }: { readonly children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);
  const [loaded, setLoaded] = useState(false);
  const { width } = useWindowDimensions();
  const scale = uiScaleForWidth(width, Platform.isTV);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (isLanguage(stored)) setLanguageState(stored);
      })
      .catch(() => undefined)
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    applyDocumentLanguage(language, directionOf(language));
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => undefined);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => {
      const next = otherLanguage(current);
      AsyncStorage.setItem(STORAGE_KEY, next).catch(() => undefined);
      return next;
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      direction: directionOf(language),
      type: typeFor(language, scale),
      scale,
      t: (key) => translate(language, key),
      toggleLanguage,
      setLanguage,
    }),
    [language, scale, toggleLanguage, setLanguage],
  );

  // Wait for the stored choice so the screen never flashes in the wrong language.
  if (!loaded) return null;

  return (
    <LanguageContext.Provider value={value}>
      <View style={{ flex: 1, direction: value.direction }}>{children}</View>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return value;
}
