import { el, progressDots, shake, startGame, type GameContext } from '@fanoos/game-kit';
import { ARABIC_LETTERS, ENGLISH_LETTERS, ROUNDS, makeRound, optionCount } from './logic';

const FIND = { ar: 'أين الحرف', en: 'Find the letter' } as const;
const BUBBLES = ['#FFD84D', '#8FD8FF', '#A6EBB0', '#FFB8CB', '#CDBBFF', '#FFD7C2'];

function play(ctx: GameContext) {
  const { app, t, common, speak } = ctx;
  const letters = ctx.lang === 'ar' ? ARABIC_LETTERS : ENGLISH_LETTERS;
  let round = 0;
  let correct = 0;
  let previous: string | undefined;

  const next = () => {
    if (round >= ROUNDS) return ctx.finish(correct, ROUNDS);
    const r = makeRound(letters, optionCount(ctx.ageGroup), Math.random, previous);
    previous = r.target;

    const prompt = el('h1', 'prompt');
    prompt.append(el('span', '', `${t(FIND)} `), el('span', 'target', r.target));
    const hear = el('button', 'hear', t(common.hear));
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
        if (letter !== r.target) {
          shake(b);
          feedback.textContent = t(common.again);
          return;
        }
        b.classList.add('pop');
        feedback.textContent = t(common.great);
        options.querySelectorAll('button').forEach((x) => (x.disabled = true));
        if (tries === 1) correct += 1;
        round += 1;
        setTimeout(next, 900);
      });
      options.append(b);
    });

    app.replaceChildren(progressDots(ROUNDS, round), prompt, hear, options, feedback);
    (options.firstElementChild as HTMLButtonElement | null)?.focus();
    speak(r.target);
  };
  next();
}

startGame(play);
