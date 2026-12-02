import { useEffect, useRef } from 'react';
import { PROTOCOL_VERSION, parseGameMessage, type HostMessage } from '@fanoos/game-sdk';
import { colors, radius } from '@fanoos/ui';
import type { GamePlayerProps } from './types';
import { GameStatus } from './GameStatus';
import { useVerifiedGame } from './useVerifiedGame';

/**
 * Browsers and Samsung/LG TVs. The verified game runs in an iframe sandboxed to scripts only:
 * opaque origin, no access to the app, its storage or cookies, no popups, no navigation.
 * Its own CSP blocks all network requests.
 */
export function GamePlayer({
  game,
  language,
  ageGroup,
  label,
  onComplete,
  onExit,
}: GamePlayerProps) {
  const load = useVerifiedGame(game);
  const frame = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    if (load.status !== 'ready') return;
    const onMessage = (event: MessageEvent) => {
      const target = frame.current?.contentWindow;
      if (!target || event.source !== target) return; // only our game may talk to us
      const message = parseGameMessage(event.data);
      if (!message) return;
      if (message.type === 'fanoos:ready') {
        const init: HostMessage = {
          type: 'fanoos:init',
          protocol: PROTOCOL_VERSION,
          language,
          ageGroup,
        };
        // Reviewed: the sandboxed iframe has an opaque origin, so '*' is the only valid target.
        target.postMessage(init, '*'); // nosemgrep: javascript.browser.security.wildcard-postmessage-configuration.wildcard-postmessage-configuration
        frame.current?.focus(); // let the TV remote / keyboard reach the game
      } else if (message.type === 'fanoos:complete') {
        onComplete(message.correct, message.total);
      } else {
        onExit();
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [load.status, language, ageGroup, onComplete, onExit]);

  if (load.status !== 'ready') return <GameStatus status={load.status} />;
  return (
    <iframe
      ref={frame}
      title={label}
      srcDoc={load.html}
      sandbox="allow-scripts"
      allow="focus-without-user-activation; autoplay"
      referrerPolicy="no-referrer"
      style={{
        width: '100%',
        aspectRatio: '16 / 10',
        border: 0,
        borderRadius: radius.lg,
        background: colors.surface,
        display: 'block',
      }}
    />
  );
}
