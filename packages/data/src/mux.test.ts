import { describe, expect, it } from 'vitest';
import { muxPosterUrl, muxStreamUrl } from './mux';

describe('mux urls', () => {
  it('builds stream and poster urls', () => {
    expect(muxStreamUrl('AbC123')).toBe('https://stream.mux.com/AbC123.m3u8');
    expect(muxPosterUrl('AbC123', 640.4)).toBe(
      'https://image.mux.com/AbC123/thumbnail.webp?width=640',
    );
  });

  it('refuses ids that could change the url', () => {
    expect(() => muxStreamUrl('../x')).toThrow(RangeError);
    expect(() => muxStreamUrl('a.evil.com/')).toThrow(RangeError);
  });
});
