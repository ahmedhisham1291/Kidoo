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
 * Used inside a game. Talks to the Kidoo app whether the game runs in a web iframe or a
 * native WebView. Games call `ready()`, receive the child's language and age group, then
 * call `complete()` with the score.
 */
export function createGameClient(win: GameWindow) {
  const send = (message: GameMessage) => {
    if (win.ReactNativeWebView) {
      win.ReactNativeWebView.postMessage(JSON.stringify(message));
    } else if (win.parent && win.parent !== (win as unknown)) {
      // The game iframe is sandboxed with an opaque origin, so '*' is the only usable target.
      // Messages carry no personal data; the host checks the sender before trusting them.
      win.parent.postMessage(message, '*');
    }
  };

  return {
    ready: () => send({ type: 'kidoo:ready', protocol: PROTOCOL_VERSION }),
    complete: (correct: number, total: number) => send({ type: 'kidoo:complete', correct, total }),
    exit: () => send({ type: 'kidoo:exit' }),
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
