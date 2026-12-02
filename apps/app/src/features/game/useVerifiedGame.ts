import { useEffect, useState } from 'react';
import type { GameRef } from '@fanoos/core';
import { loadVerifiedGame } from '@fanoos/data';
import { sha384Base64 } from './sha384';

export type GameLoad =
  | { readonly status: 'loading' }
  | { readonly status: 'ready'; readonly html: string }
  | { readonly status: 'error' };

/** Downloads the game and hands back its HTML only after the SHA-384 check passes. */
export function useVerifiedGame(game: GameRef): GameLoad {
  const [state, setState] = useState<GameLoad>({ status: 'loading' });
  useEffect(() => {
    let active = true;
    setState({ status: 'loading' });
    loadVerifiedGame(game, fetch, sha384Base64)
      .then((html) => active && setState({ status: 'ready', html }))
      .catch(() => active && setState({ status: 'error' }));
    return () => {
      active = false;
    };
  }, [game]);
  return state;
}
