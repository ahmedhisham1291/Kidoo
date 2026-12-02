import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { GameRef } from '@fanoos/core';
import { loadGame, type GameCache } from '@fanoos/data';
import { sha384Base64 } from './sha384';

export type GameLoad =
  | { readonly status: 'loading' }
  | { readonly status: 'ready'; readonly html: string }
  | { readonly status: 'error' };

const cache: GameCache = {
  get: (key) => AsyncStorage.getItem(key),
  set: (key, html) => AsyncStorage.setItem(key, html),
};

/**
 * Hands back a game's HTML only after the SHA-384 check passes. A saved copy starts instantly
 * and offline; downloads retry on a weak connection. `retry` re-runs a failed load.
 */
export function useVerifiedGame(game: GameRef): GameLoad & { readonly retry: () => void } {
  const [state, setState] = useState<GameLoad>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setState({ status: 'loading' });
    loadGame(game, { fetch, sha384: sha384Base64, cache })
      .then((html) => active && setState({ status: 'ready', html }))
      .catch(() => active && setState({ status: 'error' }));
    return () => {
      active = false;
    };
  }, [game, attempt]);
  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
