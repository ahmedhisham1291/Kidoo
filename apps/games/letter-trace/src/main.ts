import { el, progressDots, shake, startGame, type GameContext } from '@fanoos/game-kit';
import {
  ARABIC_LETTERS,
  ENGLISH_LETTERS,
  dilate,
  passes,
  pickLetters,
  roundsFor,
  scoreTrace,
} from './logic';

const TRACE = { ar: 'اكتب الحرف بإصبعك', en: 'Trace the letter with your finger' } as const;
const WATCH = { ar: 'شاهد الحرف', en: 'Look at the letter' } as const;
const CHECK = { ar: 'انتهيت', en: 'Done' } as const;
const CLEAR = { ar: 'امسح', en: 'Clear' } as const;
const NEXT = { ar: 'التالي', en: 'Next' } as const;

/** Small grid the drawing is compared on: fast, and forgiving of tiny wobbles. */
const GRID = 48;
const FONT = '800 {size}px system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif';

/** TV remotes and other devices with no touch or mouse can't trace; they get a look-and-say round. */
const canDraw = () => !window.matchMedia('(any-pointer: none)').matches;

function letterMask(letter: string): Uint8Array {
  const c = document.createElement('canvas');
  c.width = GRID;
  c.height = GRID;
  const g = c.getContext('2d') as CanvasRenderingContext2D;
  drawLetter(g, letter, GRID, '#000');
  const data = g.getImageData(0, 0, GRID, GRID).data;
  const out = new Uint8Array(GRID * GRID);
  for (let i = 0; i < out.length; i++) out[i] = (data[i * 4 + 3] ?? 0) > 100 ? 1 : 0;
  return out;
}

/** Draws the letter scaled and centred by its real outline (Arabic letters sit low on the baseline). */
function drawLetter(g: CanvasRenderingContext2D, letter: string, size: number, color: string) {
  g.clearRect(0, 0, size, size);
  g.fillStyle = color;
  g.direction = 'ltr'; // measure and place the same way in Arabic pages
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  const probe = size;
  g.font = FONT.replace('{size}', String(probe));
  const m = g.measureText(letter);
  const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight || probe * 0.6;
  const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || probe * 0.7;
  const k = Math.min((size * 0.72) / w, (size * 0.72) / h);
  g.font = FONT.replace('{size}', String(Math.round(probe * k)));
  const x = (size - w * k) / 2 + m.actualBoundingBoxLeft * k;
  const y = (size - h * k) / 2 + m.actualBoundingBoxAscent * k;
  g.fillText(letter, x, y);
}

function play(ctx: GameContext) {
  const { app, t, common, speak } = ctx;
  const total = roundsFor(ctx.ageGroup);
  const letters = pickLetters(
    ctx.lang === 'ar' ? ARABIC_LETTERS : ENGLISH_LETTERS,
    total,
    Math.random,
  );
  let index = 0;
  let correct = 0;

  const next = () => {
    const letter = letters[index];
    if (letter === undefined) return ctx.finish(correct, total);
    const drawing = canDraw();

    const prompt = el('h1', 'prompt', t(drawing ? TRACE : WATCH));
    const hear = el('button', 'hear', t(common.hear));
    hear.addEventListener('click', () => speak(letter));
    const board = el('div', 'board card');
    const canvas = el('canvas', 'pad');
    board.append(canvas);
    const feedback = el('p', 'feedback');
    feedback.setAttribute('role', 'status');
    const actions = el('div', 'actions');

    const advance = (firstTry: boolean) => {
      if (firstTry) correct += 1;
      index += 1;
      setTimeout(next, 900);
    };

    app.replaceChildren(progressDots(total, index), prompt, hear, board, actions, feedback);

    const px = Math.round(board.clientWidth * (window.devicePixelRatio || 1));
    canvas.width = px;
    canvas.height = px;
    const g = canvas.getContext('2d') as CanvasRenderingContext2D;
    const guide = () => drawLetter(g, letter, px, '#d7e3f5');
    guide();
    speak(letter);

    if (!drawing) {
      const go = el('button', 'action', t(NEXT));
      go.addEventListener('click', () => advance(true));
      actions.append(go);
      go.focus();
      return;
    }

    // Ink is also drawn on a small grid so it can be compared with the letter's shape.
    const ink = document.createElement('canvas');
    ink.width = GRID;
    ink.height = GRID;
    const ig = ink.getContext('2d') as CanvasRenderingContext2D;
    const shape = letterMask(letter);
    const nearShape = dilate(shape, GRID, 2);
    let tries = 0;
    let last: { x: number; y: number } | null = null;

    const point = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    };
    const line = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      for (const [ctx2d, size, width] of [
        [g, px, px * 0.07],
        [ig, GRID, GRID * 0.07],
      ] as const) {
        ctx2d.strokeStyle = '#2f5bea';
        ctx2d.lineWidth = width;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(a.x * size, a.y * size);
        ctx2d.lineTo(b.x * size, b.y * size);
        ctx2d.stroke();
      }
    };
    canvas.addEventListener('pointerdown', (e) => {
      canvas.setPointerCapture(e.pointerId);
      last = point(e);
      line(last, last);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!last) return;
      const p = point(e);
      line(last, p);
      last = p;
    });
    const stop = () => (last = null);
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);

    const clear = () => {
      guide();
      ig.clearRect(0, 0, GRID, GRID);
    };
    const clearButton = el('button', 'action secondary', t(CLEAR));
    clearButton.addEventListener('click', clear);
    const check = el('button', 'action', t(CHECK));
    check.addEventListener('click', () => {
      tries += 1;
      const data = ig.getImageData(0, 0, GRID, GRID).data;
      const drawn = new Uint8Array(GRID * GRID);
      for (let i = 0; i < drawn.length; i++) drawn[i] = (data[i * 4 + 3] ?? 0) > 60 ? 1 : 0;
      if (passes(scoreTrace(shape, nearShape, drawn))) {
        board.classList.add('right');
        feedback.textContent = t(common.great);
        actions.querySelectorAll('button').forEach((b) => (b.disabled = true));
        advance(tries === 1);
      } else {
        shake(board);
        feedback.textContent = t(common.again);
        clear();
      }
    });
    actions.append(check, clearButton);
  };
  next();
}

startGame(play);
