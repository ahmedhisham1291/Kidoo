import type { GameRef } from '@fanoos/core';
import { ContentError, type Fetch } from './sanity';

/** The downloaded bytes differ from the admin panel's hash: never run, never retried. */
export class GameIntegrityError extends ContentError {
  constructor() {
    super('Game integrity check failed');
    this.name = 'GameIntegrityError';
  }
}

/** Games are one small HTML file; anything bigger is refused. */
export const MAX_GAME_BYTES = 5 * 1024 * 1024;

/** SHA-384 of the bytes, base64-encoded (platform supplies it: WebCrypto or expo-crypto). */
export type Sha384Base64 = (text: string) => Promise<string>;

type TextFetch = (
  url: string,
  init?: { signal?: AbortSignal },
) => Promise<Awaited<ReturnType<Fetch>> & { text: () => Promise<string> }>;

/**
 * Downloads a game and returns its HTML only if it matches the SHA-384 recorded in the admin
 * panel. A tampered, swapped or partially downloaded bundle is never run.
 */
export async function loadVerifiedGame(
  game: GameRef,
  fetchFn: TextFetch,
  sha384: Sha384Base64,
  timeoutMs = 15_000,
): Promise<string> {
  if (!game.bundleUrl.startsWith('https://'))
    throw new ContentError('Game must be served over HTTPS');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchFn(game.bundleUrl, { signal: controller.signal });
    if (!res.ok) throw new ContentError(`Game download answered ${res.status}`);
    const html = await res.text();
    if (html.length > MAX_GAME_BYTES) throw new ContentError('Game bundle is too large');
    const actual = `sha384-${await sha384(html)}`;
    if (actual !== game.integrity) throw new GameIntegrityError();
    return html;
  } finally {
    clearTimeout(timer);
  }
}

/** Where verified games are kept on the device (AsyncStorage in the app). */
export interface GameCache {
  get(key: string): Promise<string | null>;
  set(key: string, html: string): Promise<void>;
}

export interface GameLoaderDeps {
  readonly fetch: TextFetch;
  readonly sha384: Sha384Base64;
  readonly cache: GameCache;
  /** Waits between attempts; replaced in tests. */
  readonly sleep?: (ms: number) => Promise<void>;
}

const RETRY_DELAYS_MS = [600, 2_000];

export function gameCacheKey(game: GameRef): string {
  return `fanoos.game.${game.id}@${game.version}`;
}

/**
 * Loads a game the reliable way: a copy saved on the device starts instantly (and works offline);
 * otherwise it is downloaded, retrying twice on a weak connection. Every copy, saved or fresh, is
 * checked against the admin panel's SHA-384 before it runs.
 */
export async function loadGame(game: GameRef, deps: GameLoaderDeps): Promise<string> {
  const key = gameCacheKey(game);
  const saved = await deps.cache.get(key).catch(() => null);
  if (saved !== null && `sha384-${await deps.sha384(saved)}` === game.integrity) return saved;

  const sleep = deps.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  for (let attempt = 0; ; attempt++) {
    try {
      const html = await loadVerifiedGame(game, deps.fetch, deps.sha384);
      await deps.cache.set(key, html).catch(() => undefined);
      return html;
    } catch (error) {
      const delay = RETRY_DELAYS_MS[attempt];
      if (error instanceof GameIntegrityError || delay === undefined) throw error;
      await sleep(delay);
    }
  }
}
