import type { Bilingual } from '@fanoos/game-kit';

export interface Word {
  readonly id: string;
  readonly word: Bilingual;
  /** Inner SVG markup for a 0 0 100 100 view box. Static and trusted (no user input). */
  readonly picture: string;
}

const Y = '#FFC21A';
export const WORDS: readonly Word[] = [
  {
    id: 'sun',
    word: { ar: 'شمس', en: 'sun' },
    picture: `<g stroke="${Y}" stroke-width="7" stroke-linecap="round"><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/></g><circle cx="50" cy="50" r="22" fill="${Y}"/>`,
  },
  {
    id: 'moon',
    word: { ar: 'قمر', en: 'moon' },
    picture: `<path d="M64 12a40 40 0 1 0 22 62A32 32 0 1 1 64 12z" fill="${Y}"/>`,
  },
  {
    id: 'apple',
    word: { ar: 'تفاحة', en: 'apple' },
    picture: `<path d="M50 30c-14-10-36-4-36 22 0 22 16 40 28 40 4 0 6-2 8-2s4 2 8 2c12 0 28-18 28-40 0-26-22-32-36-22z" fill="#F25C54"/><path d="M50 30c0-10 2-16 6-20" stroke="#7A4B2A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 18c8-8 18-6 20-4-4 8-12 10-20 4z" fill="#5FCB72"/>`,
  },
  {
    id: 'fish',
    word: { ar: 'سمكة', en: 'fish' },
    picture: `<path d="M70 50L94 30v40z" fill="#2F8FD8"/><ellipse cx="44" cy="50" rx="32" ry="22" fill="#4FB8EE"/><circle cx="28" cy="44" r="5" fill="#1E2A4A"/>`,
  },
  {
    id: 'cat',
    word: { ar: 'قطة', en: 'cat' },
    picture: `<path d="M22 40L18 12l22 16zM78 40l4-28-22 16z" fill="#F5A47A"/><circle cx="50" cy="56" r="32" fill="#F5A47A"/><circle cx="38" cy="50" r="5" fill="#1E2A4A"/><circle cx="62" cy="50" r="5" fill="#1E2A4A"/><path d="M46 62h8l-4 5z" fill="#F27FA0"/><path d="M30 66h-16M30 72l-14 4M70 66h16M70 72l14 4" stroke="#1E2A4A" stroke-width="2"/>`,
  },
  {
    id: 'house',
    word: { ar: 'بيت', en: 'house' },
    picture: `<path d="M50 10L8 46h84z" fill="#F25C54"/><rect x="18" y="44" width="64" height="46" fill="#FFD7C2"/><rect x="42" y="62" width="16" height="28" fill="#9E6B4A"/><rect x="24" y="54" width="12" height="12" fill="#8FD8FF"/><rect x="64" y="54" width="12" height="12" fill="#8FD8FF"/>`,
  },
  {
    id: 'tree',
    word: { ar: 'شجرة', en: 'tree' },
    picture: `<rect x="43" y="56" width="14" height="36" fill="#9E6B4A"/><circle cx="50" cy="38" r="30" fill="#5FCB72"/><circle cx="30" cy="52" r="16" fill="#5FCB72"/><circle cx="70" cy="52" r="16" fill="#5FCB72"/>`,
  },
  {
    id: 'star',
    word: { ar: 'نجمة', en: 'star' },
    picture: `<path d="M50 6l13 27 30 4-22 21 5 30-26-14-26 14 5-30L7 37l30-4z" fill="${Y}"/>`,
  },
  {
    id: 'ball',
    word: { ar: 'كرة', en: 'ball' },
    picture: `<circle cx="50" cy="50" r="40" fill="#2F5BEA"/><path d="M12 42c26 8 50 8 76 0M14 64c24-8 48-8 72 0" stroke="#FFFFFF" stroke-width="6" fill="none"/>`,
  },
  {
    id: 'car',
    word: { ar: 'سيارة', en: 'car' },
    picture: `<path d="M24 46l10-18h32l10 18z" fill="#F25C54"/><rect x="8" y="44" width="84" height="26" rx="8" fill="#F25C54"/><path d="M38 32h24l6 12H32z" fill="#8FD8FF"/><circle cx="28" cy="72" r="10" fill="#1E2A4A"/><circle cx="72" cy="72" r="10" fill="#1E2A4A"/>`,
  },
  {
    id: 'heart',
    word: { ar: 'قلب', en: 'heart' },
    picture: `<path d="M50 88S10 62 10 36c0-14 10-24 22-24 8 0 14 4 18 10 4-6 10-10 18-10 12 0 22 10 22 24 0 26-40 52-40 52z" fill="#F27FA0"/>`,
  },
  {
    id: 'flower',
    word: { ar: 'وردة', en: 'flower' },
    picture: `<path d="M50 56v38" stroke="#5FCB72" stroke-width="6"/><g fill="#FFB8CB"><circle cx="50" cy="20" r="14"/><circle cx="72" cy="36" r="14"/><circle cx="64" cy="60" r="14"/><circle cx="36" cy="60" r="14"/><circle cx="28" cy="36" r="14"/></g><circle cx="50" cy="42" r="12" fill="${Y}"/>`,
  },
];
