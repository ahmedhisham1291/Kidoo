import { useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { PROTOCOL_VERSION, parseGameMessage, type HostMessage } from '@kidoo/game-sdk';
import { colors, radius } from '@kidoo/ui';
import type { GamePlayerProps } from './types';
import { GameStatus } from './GameStatus';
import { useVerifiedGame } from './useVerifiedGame';

/** Only the inline game document may load; links and redirects are blocked. */
const ALLOWED = /^(about:blank|about:srcdoc|data:)/;

/**
 * iOS, Android and Android TV. The verified game runs in a WebView with no file access, no
 * new windows and no navigation; its CSP blocks network requests. Apple TV has no WebView,
 * so the lesson screen shows a message there instead.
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
  // The child's settings are known up front, so hand them to the game as soon as it loads,
  // as a 'message' event exactly like the web iframe receives.
  const initScript = useMemo(() => {
    const init: HostMessage = {
      type: 'kidoo:init',
      protocol: PROTOCOL_VERSION,
      language,
      ageGroup,
    };
    return `window.dispatchEvent(new MessageEvent('message', { data: ${JSON.stringify(init)} })); true;`;
  }, [language, ageGroup]);

  const onMessage = useCallback(
    (event: WebViewMessageEvent) => {
      const message = parseGameMessage(event.nativeEvent.data);
      if (!message) return;
      if (message.type === 'kidoo:complete') {
        onComplete(message.correct, message.total);
      } else {
        onExit();
      }
    },
    [onComplete, onExit],
  );

  if (load.status !== 'ready') return <GameStatus status={load.status} />;
  return (
    <View style={styles.frame} accessibilityLabel={label}>
      <WebView
        source={{ html: load.html, baseUrl: 'about:blank' }}
        originWhitelist={['about:*', 'data:*']}
        onShouldStartLoadWithRequest={(req) => ALLOWED.test(req.url)}
        onMessage={onMessage}
        injectedJavaScript={initScript}
        javaScriptEnabled
        domStorageEnabled={false}
        allowFileAccess={false}
        allowFileAccessFromFileURLs={false}
        allowUniversalAccessFromFileURLs={false}
        setSupportMultipleWindows={false}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback
        incognito
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    aspectRatio: 16 / 10,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  webview: { flex: 1, backgroundColor: colors.surface },
});
