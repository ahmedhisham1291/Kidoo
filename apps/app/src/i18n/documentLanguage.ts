import type { Direction, Language } from '@fanoos/i18n';

/** Native apps have no HTML document; the web version is in documentLanguage.web.ts. */
export function applyDocumentLanguage(_language: Language, _direction: Direction): void {}
