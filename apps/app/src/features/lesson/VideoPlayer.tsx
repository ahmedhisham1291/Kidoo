import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useEvent } from 'expo';
import { VideoView, useVideoPlayer } from 'expo-video';
import { muxStreamUrl } from '@fanoos/data';
import { colors, radius, space } from '@fanoos/ui';
import { BigButton } from '../../components/BigButton';
import { useLanguage } from '../../i18n/LanguageProvider';

interface Props {
  readonly playbackId: string;
  readonly label: string;
}

/**
 * Phones, tablets and Android TV: native HLS playback of the single Mux upload. The system
 * player adapts quality to the connection; if loading fails, a big "try again" button appears.
 */
export function VideoPlayer({ playbackId, label }: Props) {
  const [attempt, setAttempt] = useState(0);
  return (
    <Player
      key={attempt}
      playbackId={playbackId}
      label={label}
      onRetry={() => setAttempt((n) => n + 1)}
    />
  );
}

function Player({ playbackId, label, onRetry }: Props & { readonly onRetry: () => void }) {
  const { t } = useLanguage();
  const player = useVideoPlayer(muxStreamUrl(playbackId), (p) => {
    p.loop = false;
    p.play();
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  return (
    <View>
      <VideoView
        player={player}
        style={styles.video}
        nativeControls
        allowsPictureInPicture={false}
        contentFit="contain"
        accessibilityLabel={label}
      />
      {status === 'error' ? (
        <View style={styles.retry}>
          <BigButton label={t('video.retry')} onPress={onRetry} preferredFocus />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  video: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: radius.lg,
    backgroundColor: colors.ink,
    overflow: 'hidden',
  },
  retry: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.lg,
  },
});
