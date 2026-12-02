const PLAYBACK_ID = /^[A-Za-z0-9]{1,128}$/;

function checked(playbackId: string): string {
  if (!PLAYBACK_ID.test(playbackId)) throw new RangeError('Invalid Mux playback id');
  return playbackId;
}

/** HLS stream: Mux adapts quality to each phone, browser and TV from the single upload. */
export function muxStreamUrl(playbackId: string): string {
  return `https://stream.mux.com/${checked(playbackId)}.m3u8`;
}

/** Still frame shown before playback starts. */
export function muxPosterUrl(playbackId: string, width = 960): string {
  return `https://image.mux.com/${checked(playbackId)}/thumbnail.webp?width=${Math.round(width)}`;
}
