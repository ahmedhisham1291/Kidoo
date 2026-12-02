import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { muxPosterUrl, muxStreamUrl } from '@fanoos/data';
import { colors, radius, space } from '@fanoos/ui';
import { useLanguage } from '../../i18n/LanguageProvider';

interface Props {
  readonly playbackId: string;
  readonly label: string;
}

/**
 * Browsers and Samsung/LG TVs. Safari, iPhones and most TVs play HLS natively; other browsers
 * download hls.js (light build) only when a video is opened, so it never slows the home screen.
 * Adaptive bitrate starts low and climbs, so playback starts fast even on a weak connection.
 * Deliberately no player analytics: nothing about the child leaves the device.
 */
export function VideoPlayer({ playbackId, label }: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const { t, type } = useLanguage();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    setFailed(false);
    const src = muxStreamUrl(playbackId);
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      const onError = () => setFailed(true);
      video.addEventListener('error', onError);
      return () => video.removeEventListener('error', onError);
    }

    let destroyed = false;
    let destroy: () => void = () => undefined;
    import('hls.js/light')
      .then(({ default: Hls }) => {
        if (destroyed || !Hls.isSupported()) return;
        const hls = new Hls({
          capLevelToPlayerSize: true, // never fetch more pixels than the screen shows
          startLevel: -1, // pick the first quality from a quick bandwidth estimate
          abrEwmaDefaultEstimate: 1_000_000, // assume ~1 Mbps until measured: fast first frame
          maxBufferLength: 30,
          backBufferLength: 30, // keep memory low on TVs and older phones
        });
        // hls.js already retries each request; these restarts cover longer drops, then the
        // child sees a big "try again" button instead of a frozen player.
        let networkRestarts = 0;
        let mediaRecoveries = 0;
        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (!data.fatal) return;
          // A playlist that never loaded can't be resumed (hls.js has already retried it).
          const playlistFailed = data.details.startsWith('manifest');
          if (
            data.type === Hls.ErrorTypes.NETWORK_ERROR &&
            !playlistFailed &&
            networkRestarts++ < 3
          ) {
            hls.startLoad();
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRecoveries++ < 2) {
            hls.recoverMediaError();
          } else setFailed(true);
        });
        hls.loadSource(src);
        hls.attachMedia(video);
        destroy = () => hls.destroy();
      })
      .catch(() => setFailed(true));
    return () => {
      destroyed = true;
      destroy();
    };
  }, [playbackId, attempt]);

  return (
    <View>
      <video
        key={attempt}
        ref={ref}
        aria-label={label}
        poster={muxPosterUrl(playbackId)}
        controls
        playsInline
        autoPlay
        preload="auto"
        controlsList="nodownload noremoteplayback"
        disablePictureInPicture
        style={{
          width: '100%',
          aspectRatio: '16 / 9',
          borderRadius: radius.lg,
          backgroundColor: colors.ink,
          display: 'block',
        }}
      />
      {failed ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => setAttempt((n) => n + 1)}
          style={styles.retry}
        >
          <Text style={[type.title, styles.retryText]}>{t('video.retry')}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  retry: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    backgroundColor: colors.ink,
    padding: space.lg,
  },
  retryText: { color: colors.surface, textAlign: 'center' },
});
