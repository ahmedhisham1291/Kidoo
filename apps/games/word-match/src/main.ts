import { el, progressDots, shake, startGame, type GameContext } from '@fanoos/game-kit';
import { ROUNDS, makeRound } from './logic';
import type { Word } from './words';

const FIND = { ar: 'أين', en: 'Find the' } as const;

function picture(word: Word): HTMLElement {
  const box = el('span', 'picture');
  // Static drawings from words.ts only; nothing here comes from the network or the user.
  // nosemgrep: javascript.browser.security.insecure-document-method.insecure-document-method
  box.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${word.picture}</svg>`;
  return box;
}

function play(ctx: GameContext) {
  const { app, t, common, speak } = ctx;
  let round = 0;
  let correct = 0;
  let previous: Word | undefined;

  const next = () => {
    if (round >= ROUNDS) return ctx.finish(correct, ROUNDS);
    const r = makeRound(ctx.ageGroup, Math.random, previous);
    previous = r.target;
    const say = `${t(FIND)} ${t(r.target.word)}`;

    const prompt = el('h1', 'prompt');
    prompt.append(el('span', '', `${t(FIND)} `), el('span', 'target', t(r.target.word)));
    const hear = el('button', 'hear', t(common.hear));
    hear.addEventListener('click', () => speak(say));
    const feedback = el('p', 'feedback');
    feedback.setAttribute('role', 'status');
    const options = el('div', 'options');
    let tries = 0;
    for (const w of r.options) {
      const b = el('button', 'card choice');
      b.setAttribute('aria-label', t(w.word));
      b.append(picture(w));
      b.addEventListener('click', () => {
        tries += 1;
        if (w !== r.target) {
          shake(b);
          feedback.textContent = t(common.again);
          speak(t(w.word));
          return;
        }
        b.classList.add('right');
        feedback.textContent = t(common.great);
        options.querySelectorAll('button').forEach((x) => (x.disabled = true));
        if (tries === 1) correct += 1;
        round += 1;
        setTimeout(next, 1000);
      });
      options.append(b);
    }

    app.replaceChildren(progressDots(ROUNDS, round), prompt, hear, options, feedback);
    (options.firstElementChild as HTMLButtonElement | null)?.focus();
    speak(say);
  };
  next();
}

startGame(play);
