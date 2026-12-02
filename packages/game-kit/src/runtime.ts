import { starsForAttempt, type AgeGroup } from '@fanoos/core';
import { createGameClient } from '@fanoos/game-sdk';

export type Lang = 'ar' | 'en';
export type Bilingual = Readonly<Record<Lang, string>>;

const TEXT = {
  great: { ar: 'أحسنت!', en: 'Great job!' },
  again: { ar: 'حاول مرة أخرى', en: 'Try again' },
  finished: { ar: 'انتهت اللعبة!', en: 'All done!' },
  playAgain: { ar: 'العب مرة أخرى', en: 'Play again' },
  done: { ar: 'تم', en: 'Done' },
  hear: { ar: 'اسمع', en: 'Listen' },
} as const satisfies Record<string, Bilingual>;

export interface GameContext {
  readonly lang: Lang;
  readonly ageGroup: AgeGroup;
  /** The game's whole screen; replace its children to change screens. */
  readonly app: HTMLElement;
  /** Picks the string for the current language. */
  readonly t: (text: Bilingual) => string;
  /** Shared words every game uses: great, again, hear… */
  readonly common: typeof TEXT;
  /** Reads text aloud with the device's voice (no network). */
  readonly speak: (text: string) => void;
  /** Ends the round set: reports the score to the app and shows the stars screen. */
  readonly finish: (correct: number, total: number) => void;
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Progress dots: filled for finished rounds. */
export function progressDots(total: number, done: number): HTMLElement {
  const dots = el('div', 'dots');
  dots.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < total; i++) dots.append(el('span', i < done ? 'dot on' : 'dot'));
  return dots;
}

/** Restarts the shake animation on a wrong answer. */
export function shake(node: HTMLElement) {
  node.classList.remove('shake');
  void node.offsetWidth;
  node.classList.add('shake');
}

/** Arrow keys / TV remote move between the buttons on screen; Enter presses (native button). */
function enableArrowKeys() {
  document.addEventListener('keydown', (e) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
    if (!keys.includes(e.key)) return;
    const buttons = [...document.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
    if (buttons.length === 0) return;
    e.preventDefault();
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const rtl = document.documentElement.dir === 'rtl';
    const forward = e.key === 'ArrowDown' || e.key === (rtl ? 'ArrowLeft' : 'ArrowRight');
    const next = i < 0 ? 0 : (i + (forward ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next]?.focus();
  });
}

/**
 * Starts a game: waits for the app's init message (language and age group), sets the page
 * direction, runs `play`, and handles the shared stars screen and "play again".
 */
export function startGame(play: (ctx: GameContext) => void) {
  const client = createGameClient(window as unknown as Parameters<typeof createGameClient>[0]);
  const app = document.getElementById('app') as HTMLElement;
  let lang: Lang = navigator.language.startsWith('ar') ? 'ar' : 'en';
  let ageGroup: AgeGroup = '3-5';
  let started = false;

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
    u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  const run = () => {
    const ctx: GameContext = {
      lang,
      ageGroup,
      app,
      t: (text) => text[lang],
      common: TEXT,
      speak,
      finish: (correct, total) => {
        client.complete(correct, total);
        const stars = starsForAttempt(correct, total);
        app.replaceChildren();
        const row = el('div', 'stars');
        row.setAttribute('aria-label', `${stars} / 3`);
        for (let i = 0; i < 3; i++) row.append(el('span', i < stars ? 'star on' : 'star', '★'));
        const again = el('button', 'action', TEXT.playAgain[lang]);
        again.addEventListener('click', run);
        const done = el('button', 'action secondary', TEXT.done[lang]);
        done.addEventListener('click', () => client.exit());
        const actions = el('div', 'actions');
        actions.append(again, done);
        app.append(el('h1', 'prompt', TEXT.finished[lang]), row, actions);
        again.focus();
      },
    };
    play(ctx);
  };

  const start = () => {
    if (started) return;
    started = true;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    run();
  };

  enableArrowKeys();
  client.onInit((init) => {
    lang = init.language;
    ageGroup = init.ageGroup;
    start();
  });
  client.ready();
  // Opened directly in a browser (development): start with defaults.
  setTimeout(start, 800);
}
