import { describe, expect, it, vi } from 'vitest';
import {
  ContentError,
  LESSONS_QUERY,
  SECTIONS_QUERY,
  fetchLessons,
  fetchSections,
  queryUrl,
  sanityConfigFrom,
  type Fetch,
} from './sanity';

const config = { projectId: 'abc123', dataset: 'production' };

const section = {
  id: 'games',
  kind: 'games',
  title: { ar: 'الألعاب', en: 'Games' },
  color: 'lavender',
  ageGroups: ['3-5'],
  order: 1,
  visible: true,
};

const respond =
  (status: number, body: unknown): Fetch =>
  async () => ({ ok: status >= 200 && status < 300, status, json: async () => body });

describe('sanityConfigFrom', () => {
  it('returns null until a project id is configured', () => {
    expect(sanityConfigFrom(undefined, undefined)).toBeNull();
    expect(sanityConfigFrom('', 'production')).toBeNull();
  });

  it('rejects ids that could change the URL', () => {
    expect(sanityConfigFrom('abc.evil.com/x', 'production')).toBeNull();
    expect(sanityConfigFrom('abc123', '../secrets')).toBeNull();
  });

  it('defaults the dataset to production', () => {
    expect(sanityConfigFrom('abc123', undefined)).toEqual(config);
  });
});

describe('queryUrl', () => {
  it('uses the cached, published-only CDN host and encodes the query', () => {
    const url = queryUrl(config, SECTIONS_QUERY);
    expect(url.startsWith('https://abc123.apicdn.sanity.io/')).toBe(true);
    expect(url).toContain('/data/query/production?query=');
    expect(url).not.toContain(' ');
  });
});

describe('fetchSections', () => {
  it('returns validated sections', async () => {
    await expect(fetchSections(config, respond(200, { result: [section] }))).resolves.toEqual([
      section,
    ]);
  });

  it('drops invalid entries from the CMS', async () => {
    const result = await fetchSections(
      config,
      respond(200, { result: [section, { ...section, id: 'x', color: 'neon' }] }),
    );
    expect(result.map((s) => s.id)).toEqual(['games']);
  });

  it('throws on HTTP errors and malformed bodies', async () => {
    await expect(fetchSections(config, respond(500, {}))).rejects.toBeInstanceOf(ContentError);
    await expect(fetchSections(config, respond(200, { nope: 1 }))).rejects.toBeInstanceOf(
      ContentError,
    );
  });

  it('aborts slow requests', async () => {
    vi.useFakeTimers();
    const hanging: Fetch = (_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new Error('aborted')));
      });
    const pending = fetchSections(config, hanging, 100);
    vi.advanceTimersByTime(150);
    await expect(pending).rejects.toThrow('aborted');
    vi.useRealTimers();
  });
});

describe('fetchLessons', () => {
  it('returns validated lessons and skips videos still processing', async () => {
    const lesson = {
      id: 'alif',
      sectionId: 'letters-ar',
      title: { ar: 'الألف', en: 'Alif' },
      format: 'video',
      playbackId: 'AbC123',
      ageGroups: ['3-5'],
      order: 1,
      visible: true,
    };
    const result = await fetchLessons(
      config,
      respond(200, { result: [lesson, { ...lesson, id: 'processing', playbackId: null }] }),
    );
    expect(result.map((l) => l.id)).toEqual(['alif']);
  });

  it('queries lessons with section keys and Mux playback ids', () => {
    expect(LESSONS_QUERY).toContain('section->key.current');
    expect(LESSONS_QUERY).toContain('video.asset->playbackId');
  });
});
