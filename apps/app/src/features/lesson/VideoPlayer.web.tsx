import { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import { muxPosterUrl, muxStreamUrl } from '@fanoos/data';
import { colors, radius } from '@fanoos/ui';

interface Props {
  readonly playbackId: string;
  readonly label: string;
}

/**
 * Browsers and Samsung/LG TVs: the browser's own <video> with hls.js where HLS is not native.
 * Deliberately no player analytics: nothing about the child leaves the device.
 */
export function VideoPlayer({ playbackId, label }: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const src = muxStreamUrl(playbackId);
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src; // Safari plays HLS natively
      return;
    }
    if (!Hls.isSupported()) return;
    const hls = new Hls({ capLevelToPlayerSize: true });
    hls.loadSource(src);
    hls.attachMedia(video);
    return () => hls.destroy();
  }, [playbackId]);

  return (
    <video
      ref={ref}
      aria-label={label}
      poster={muxPosterUrl(playbackId)}
      controls
      playsInline
      autoPlay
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
  );
}
