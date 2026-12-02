import { describe, expect, it } from 'vitest';
import {
  LANGUAGES,
  directionOf,
  isLanguage,
  localized,
  messageKeys,
  otherLanguage,
  translate,
} from './i18n';

describe('i18n', () => {
  it.each(messageKeys)('"%s" exists and is non-empty in every language', (key) => {
    for (const lang of LANGUAGES) expect(translate(lang, key).trim()).not.toBe('');
  });

  it('uses right-to-left for Arabic only', () => {
    expect(directionOf('ar')).toBe('rtl');
    expect(directionOf('en')).toBe('ltr');
  });

  it('toggles between the two languages', () => {
    expect(otherLanguage('ar')).toBe('en');
    expect(otherLanguage(otherLanguage('ar'))).toBe('ar');
  });

  it('labels the switch in the language it switches to', () => {
    expect(translate('ar', 'language.switch')).toBe('English');
    expect(translate('en', 'language.switch')).toBe('العربية');
  });

  it('validates stored values', () => {
    expect(isLanguage('ar')).toBe(true);
    expect(isLanguage('fr')).toBe(false);
    expect(isLanguage(null)).toBe(false);
  });

  it('picks CMS text by language', () => {
    expect(localized({ ar: 'ألعاب', en: 'Games' }, 'ar')).toBe('ألعاب');
  });
});
