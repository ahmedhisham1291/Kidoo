import { el, progressDots, shake, startGame, type GameContext } from '@fanoos/game-kit';
import { ROUNDS, makeRounds } from './logic';

const OR = { ar: 'أم', en: 'or' } as const;
const THINK = { ar: 'فكّر مرة أخرى', en: 'Think again' } as const;
const NEXT = { ar: 'التالي', en: 'Next' } as const;

function play(ctx: GameContext) {
  const { app, t, common, speak } = ctx;
  const rounds = makeRounds(Math.random);
  let index = 0;
  let correct = 0;

  const next = () => {
    const round = rounds[index];
    if (!round) return ctx.finish(correct, ROUNDS);
    const { scenario, kindFirst } = round;
    const [first, second] = kindFirst
      ? [scenario.kind, scenario.unkind]
      : [scenario.unkind, scenario.kind];
    const answers = [first, second];
    const comma = ctx.lang === 'ar' ? '،' : ',';
    const mark = ctx.lang === 'ar' ? '؟' : '?';
    const say = `${t(scenario.question)} ${t(first)}${comma} ${t(OR)} ${t(second)}${mark}`;

    const question = el('h1', 'prompt question', t(scenario.question));
    const hear = el('button', 'hear', t(common.hear));
    hear.addEventListener('click', () => speak(say));
    const feedback = el('p', 'feedback');
    feedback.setAttribute('role', 'status');
    const options = el('div', 'answers');
    let tries = 0;
    for (const answer of answers) {
      const b = el('button', 'card answer', t(answer));
      b.addEventListener('click', () => {
        tries += 1;
        if (answer !== scenario.kind) {
          shake(b);
          feedback.textContent = t(THINK);
          speak(t(THINK));
          return;
        }
        b.classList.add('right');
        options.querySelectorAll('button').forEach((x) => (x.disabled = true));
        if (tries === 1) correct += 1;
        index += 1;
        feedback.textContent = `${t(common.great)} ${t(scenario.why)}`;
        speak(`${t(common.great)} ${t(scenario.why)}`);
        const go = el('button', 'action', t(NEXT));
        go.addEventListener('click', next);
        app.append(go);
        go.focus();
      });
      options.append(b);
    }

    app.replaceChildren(progressDots(ROUNDS, index), question, hear, options, feedback);
    (options.firstElementChild as HTMLButtonElement | null)?.focus();
    speak(say);
  };
  next();
}

startGame(play);
