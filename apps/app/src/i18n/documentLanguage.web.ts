import type { Direction, Language } from '@tamra/i18n';

/** Sets <html lang dir> so browsers, screen readers and search engines read the right language. */
export function applyDocumentLanguage(language: Language, direction: Direction): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = language;
  document.documentElement.dir = direction;
}
