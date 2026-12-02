import { describe, expect, it } from 'vitest';
import { parseLessons } from './lesson';

const base = {
  id: 'alif',
  sectionId: 'letters-ar',
  title: { ar: 'حرف الألف', en: 'The letter Alif' },
  ageGroups: ['3-5'],
  order: 1,
  visible: true,
};
const video = { ...base, format: 'video', playbackId: 'AbC123xyz' };
const game = {
  ...base,
  id: 'pop-letters',
  format: 'game',
  game: {
    id: 'pop-letters',
    bundleUrl: 'https://games.fanoos.app/pop-letters/1.0.0/index.html',
    version: '1.0.0',
    integrity: `sha384-${'A'.repeat(64)}`,
  },
};

describe('parseLessons', () => {
  it('accepts video and game lessons', () => {
    expect(parseLessons([video, game])).toEqual({ items: [video, game], rejected: 0 });
  });

  it('rejects a video still processing (no playback id)', () => {
    expect(parseLessons([{ ...video, playbackId: null }]).rejected).toBe(1);
  });

  it('rejects games served over plain http or without an integrity hash', () => {
    const http = { ...game, game: { ...game.game, bundleUrl: 'http://evil.example/x.html' } };
    const noHash = { ...game, id: 'b', game: { ...game.game, integrity: 'sha256-abc' } };
    expect(parseLessons([http, noHash])).toEqual({ items: [], rejected: 2 });
  });

  it('rejects a mismatched format', () => {
    expect(parseLessons([{ ...video, format: 'game' }]).rejected).toBe(1);
  });
});
