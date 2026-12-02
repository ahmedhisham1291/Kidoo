import { describe, expect, it } from 'vitest';
import { loadVerifiedGame, type Sha384Base64 } from './game';

const html = '<!doctype html><title>game</title>';
// Same Web Crypto API the website build uses.
const sha384: Sha384Base64 = async (text) => {
  const digest = await crypto.subtle.digest('SHA-384', new TextEncoder().encode(text));
  return btoa(String.fromCharCode(...new Uint8Array(digest)));
};
const integrity = `sha384-${await sha384(html)}`;
const game = {
  id: 'letter-pop',
  bundleUrl: 'https://games.fanoos.app/letter-pop/1.0.0/index.html',
  version: '1.0.0',
  integrity,
};
const serve = (status: number, body: string) => async () => ({
  ok: status === 200,
  status,
  json: async () => ({}),
  text: async () => body,
});

describe('loadVerifiedGame', () => {
  it('returns the game when the hash matches', async () => {
    await expect(loadVerifiedGame(game, serve(200, html), sha384)).resolves.toBe(html);
  });

  it('refuses a tampered bundle', async () => {
    await expect(
      loadVerifiedGame(game, serve(200, `${html}<script>steal()</script>`), sha384),
    ).rejects.toThrow('integrity');
  });

  it('refuses non-HTTPS urls, HTTP errors and oversized files', async () => {
    await expect(
      loadVerifiedGame({ ...game, bundleUrl: 'http://x.test/a.html' }, serve(200, html), sha384),
    ).rejects.toThrow('HTTPS');
    await expect(loadVerifiedGame(game, serve(404, ''), sha384)).rejects.toThrow('404');
    await expect(
      loadVerifiedGame(game, serve(200, 'x'.repeat(5 * 1024 * 1024 + 1)), sha384),
    ).rejects.toThrow('too large');
  });
});
