import { StyleSheet } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';
import { muxStreamUrl } from '@fanoos/data';
import { colors, radius } from '@fanoos/ui';

interface Props {
  readonly playbackId: string;
  readonly label: string;
}

/** Phones, tablets, and Android TV: native HLS playback of the single Mux upload. */
export function VideoPlayer({ playbackId, label }: Props) {
  const player = useVideoPlayer(muxStreamUrl(playbackId), (p) => {
    p.loop = false;
    p.play();
  });
  return (
    <VideoView
      player={player}
      style={styles.video}
      nativeControls
      allowsPictureInPicture={false}
      contentFit="contain"
      accessibilityLabel={label}
    />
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
});
