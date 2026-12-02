import { PROTOCOL_VERSION, parseHostMessage, type GameMessage, type HostMessage } from './protocol';

interface NativeBridge {
  postMessage(data: string): void;
}

interface GameWindow {
  parent: { postMessage(message: unknown, targetOrigin: string): void } | null;
  ReactNativeWebView?: NativeBridge;
  addEventListener(type: 'message', listener: (event: { data: unknown }) => void): void;
}

/**
 * Used inside a game. Talks to the Fanoos app whether the game runs in a web iframe or a
 * native WebView. Games call `ready()`, receive the child's language and age group, then
 * call `complete()` with the score.
 */
export function createGameClient(win: GameWindow) {
  const send = (message: GameMessage) => {
    if (win.ReactNativeWebView) {
      win.ReactNativeWebView.postMessage(JSON.stringify(message));
    } else if (win.parent && win.parent !== (win as unknown)) {
      // Reviewed: a game does not know its embedder's origin, and the host's sandboxed iframe gives
      // it an opaque one, so '*' is the only usable target. Messages are limited by the schema to
      // ready / score / exit (no personal data), and the host checks event.source before use.
      win.parent.postMessage(message, '*'); // nosemgrep: javascript.browser.security.wildcard-postmessage-configuration.wildcard-postmessage-configuration
    }
  };

  return {
    ready: () => send({ type: 'fanoos:ready', protocol: PROTOCOL_VERSION }),
    complete: (correct: number, total: number) => send({ type: 'fanoos:complete', correct, total }),
    exit: () => send({ type: 'fanoos:exit' }),
    /** Calls back once with the host's settings; ignores anything that is not a valid init. */
    onInit(callback: (init: HostMessage) => void) {
      let done = false;
      win.addEventListener('message', (event) => {
        const init = parseHostMessage(event.data);
        if (init && !done) {
          done = true;
          callback(init);
        }
      });
    },
  };
}

export type GameClient = ReturnType<typeof createGameClient>;
