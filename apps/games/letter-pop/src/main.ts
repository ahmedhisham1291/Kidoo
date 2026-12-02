import { starsForAttempt, type AgeGroup } from '@fanoos/core';
import { createGameClient } from '@fanoos/game-sdk';
import {
  ARABIC_LETTERS,
  ENGLISH_LETTERS,
  ROUNDS,
  makeRound,
  optionCount,
  type Round,
} from './logic';

type Lang = 'ar' | 'en';

const TEXT = {
  find: { ar: 'أين الحرف', en: 'Find the letter' },
  great: { ar: 'أحسنت!', en: 'Great job!' },
  again: { ar: 'حاول مرة أخرى', en: 'Try again' },
  finished: { ar: 'انتهت اللعبة!', en: 'All done!' },
  playAgain: { ar: 'العب مرة أخرى', en: 'Play again' },
  done: { ar: 'تم', en: 'Done' },
  hear: { ar: 'اسمع', en: 'Listen' },
} as const;

const BUBBLES = ['#FFD84D', '#8FD8FF', '#A6EBB0', '#FFB8CB', '#CDBBFF', '#FFD7C2'];

const client = createGameClient(window as unknown as Parameters<typeof createGameClient>[0]);
const app = document.getElementById('app') as HTMLElement;

let lang: Lang = navigator.language.startsWith('ar') ? 'ar' : 'en';
let ageGroup: AgeGroup = '3-5';
let started = false;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function speak(letter: string) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(letter);
  u.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
  u.rate = 0.8;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

/** Arrow keys / TV remote move between the buttons on screen; Enter presses (native button). */
function enableArrowKeys() {
  document.addEventListener('keydown', (e) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
    if (!keys.includes(e.key)) return;
    const buttons = [...document.querySelectorAll<HTMLButtonElement>('button')];
    if (buttons.length === 0) return;
    e.preventDefault();
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const rtl = document.documentElement.dir === 'rtl';
    const forward = e.key === 'ArrowDown' || e.key === (rtl ? 'ArrowLeft' : 'ArrowRight');
    const next = i < 0 ? 0 : (i + (forward ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next]?.focus();
  });
}

function playGame() {
  const letters = lang === 'ar' ? ARABIC_LETTERS : ENGLISH_LETTERS;
  let round = 0;
  let correct = 0;
  let previous: string | undefined;

  const next = () => {
    if (round >= ROUNDS) return finish(correct);
    const r: Round = makeRound(letters, optionCount(ageGroup), Math.random, previous);
    previous = r.target;
    showRound(r, round, (firstTry) => {
      if (firstTry) correct += 1;
      round += 1;
      setTimeout(next, 900);
    });
  };
  next();
}

function showRound(r: Round, index: number, onSolved: (firstTry: boolean) => void) {
  app.replaceChildren();
  const dots = el('div', 'dots');
  for (let i = 0; i < ROUNDS; i++) dots.append(el('span', i < index ? 'dot on' : 'dot'));

  const prompt = el('h1', 'prompt');
  prompt.append(el('span', '', `${TEXT.find[lang]} `), el('span', 'target', r.target));

  const hear = el('button', 'hear', TEXT.hear[lang]);
  hear.addEventListener('click', () => speak(r.target));

  const feedback = el('p', 'feedback');
  feedback.setAttribute('role', 'status');
  const options = el('div', 'options');
  let tries = 0;
  r.options.forEach((letter, i) => {
    const b = el('button', 'bubble', letter);
    b.style.background = BUBBLES[i % BUBBLES.length] as string;
    b.setAttribute('aria-label', letter);
    b.addEventListener('click', () => {
      tries += 1;
      if (letter === r.target) {
        b.classList.add('pop');
        feedback.textContent = TEXT.great[lang];
        options.querySelectorAll('button').forEach((x) => (x.disabled = true));
        onSolved(tries === 1);
      } else {
        b.classList.remove('shake');
        void b.offsetWidth; // restart the animation
        b.classList.add('shake');
        feedback.textContent = TEXT.again[lang];
      }
    });
    options.append(b);
  });

  app.append(dots, prompt, hear, options, feedback);
  (options.firstElementChild as HTMLButtonElement | null)?.focus();
  speak(r.target);
}

function finish(correct: number) {
  client.complete(correct, ROUNDS);
  const stars = starsForAttempt(correct, ROUNDS);
  app.replaceChildren();
  const row = el('div', 'stars');
  row.setAttribute('aria-label', `${stars} / 3`);
  for (let i = 0; i < 3; i++) row.append(el('span', i < stars ? 'star on' : 'star', '★'));
  const again = el('button', 'action', TEXT.playAgain[lang]);
  again.addEventListener('click', playGame);
  const done = el('button', 'action secondary', TEXT.done[lang]);
  done.addEventListener('click', () => client.exit());
  const actions = el('div', 'actions');
  actions.append(again, done);
  app.append(el('h1', 'prompt', TEXT.finished[lang]), row, actions);
  again.focus();
}

function start() {
  if (started) return;
  started = true;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  playGame();
}

enableArrowKeys();
client.onInit((init) => {
  lang = init.language;
  ageGroup = init.ageGroup;
  start();
});
client.ready();
// Opened directly in a browser (development): start with defaults.
setTimeout(start, 800);
