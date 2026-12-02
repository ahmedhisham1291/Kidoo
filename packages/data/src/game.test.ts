import { describe, expect, it } from 'vitest';
import {
  GameIntegrityError,
  gameCacheKey,
  loadGame,
  loadVerifiedGame,
  type GameCache,
  type Sha384Base64,
} from './game';

const html = '<!doctype html><title>game</title>';
// Same Web Crypto API the website build uses.
const sha384: Sha384Base64 = async (text) => {
  const digest = await crypto.subtle.digest('SHA-384', new TextEncoder().encode(text));
  return btoa(String.fromCharCode(...new Uint8Array(digest)));
};
const integrity = `sha384-${await sha384(html)}`;
const game = {
  id: 'letter-pop',
  bundleUrl: 'https://games.tamrakids.com/letter-pop/1.0.0/index.html',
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

function memoryCache(
  initial: Record<string, string> = {},
): GameCache & { store: Record<string, string> } {
  const store = { ...initial };
  return {
    store,
    get: async (k) => store[k] ?? null,
    set: async (k, v) => {
      store[k] = v;
    },
  };
}
const noSleep = async () => undefined;

describe('loadGame', () => {
  it('downloads, saves, then starts from the saved copy without the network', async () => {
    const cache = memoryCache();
    await expect(loadGame(game, { fetch: serve(200, html), sha384, cache })).resolves.toBe(html);
    expect(cache.store[gameCacheKey(game)]).toBe(html);
    const offline = async () => {
      throw new TypeError('offline');
    };
    await expect(loadGame(game, { fetch: offline, sha384, cache })).resolves.toBe(html);
  });

  it('ignores a saved copy that no longer matches and downloads again', async () => {
    const cache = memoryCache({ [gameCacheKey(game)]: '<p>old</p>' });
    await expect(loadGame(game, { fetch: serve(200, html), sha384, cache })).resolves.toBe(html);
    expect(cache.store[gameCacheKey(game)]).toBe(html);
  });

  it('retries a failing connection twice before giving up', async () => {
    let calls = 0;
    const flaky = async () => {
      calls += 1;
      if (calls < 3) throw new TypeError('network');
      return { ok: true, status: 200, json: async () => ({}), text: async () => html };
    };
    const deps = { fetch: flaky, sha384, cache: memoryCache(), sleep: noSleep };
    await expect(loadGame(game, deps)).resolves.toBe(html);
    expect(calls).toBe(3);
    calls = -10;
    await expect(loadGame({ ...game, version: '9.9.9' }, deps)).rejects.toThrow('network');
  });

  it('never retries or saves a tampered bundle', async () => {
    let calls = 0;
    const tampered = async () => {
      calls += 1;
      return { ok: true, status: 200, json: async () => ({}), text: async () => '<p>evil</p>' };
    };
    const cache = memoryCache();
    await expect(
      loadGame(game, { fetch: tampered, sha384, cache, sleep: noSleep }),
    ).rejects.toBeInstanceOf(GameIntegrityError);
    expect(calls).toBe(1);
    expect(Object.keys(cache.store)).toHaveLength(0);
  });
});
