import type { GameRef } from '@fanoos/core';
import { ContentError, type Fetch } from './sanity';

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
    if (actual !== game.integrity) throw new ContentError('Game integrity check failed');
    return html;
  } finally {
    clearTimeout(timer);
  }
}
