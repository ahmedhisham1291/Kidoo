import type { Lesson, Section } from '@fanoos/core';
import { parseLessons, parseSections } from '@fanoos/schemas';

/** Public, read-only identifiers of the Sanity project. Never a token: apps read published content only. */
export interface SanityConfig {
  readonly projectId: string;
  readonly dataset: string;
}

const API_VERSION = 'v2025-02-19';
const PROJECT_ID = /^[a-z0-9]{1,32}$/;
const DATASET = /^[a-z0-9][a-z0-9_-]{0,63}$/;

/** Reads the config from public env values; returns null (use bundled content) when not set up yet. */
/** Fanoos's own Sanity project. Public ids, safe in client code; the dataset is read-only without a token. */
export const FANOOS_SANITY = { projectId: 'wlri1jjf', dataset: 'production' } as const;

export function sanityConfigFrom(
  projectId: string | undefined,
  dataset: string | undefined,
): SanityConfig | null {
  if (!projectId || !PROJECT_ID.test(projectId)) return null;
  const ds = dataset || 'production';
  return DATASET.test(ds) ? { projectId, dataset: ds } : null;
}

/** GROQ: published, visible sections shaped exactly like the app's Section model. */
export const SECTIONS_QUERY = `*[_type == "section" && visible == true]{
  "id": key.current, kind, "title": { "ar": title.ar, "en": title.en },
  color, ageGroups, order, visible
}`;

/**
 * GROQ: published, visible lessons. A video lesson carries its Mux playback id (absent while the
 * upload is still processing, so validation skips it); a game lesson carries its game reference.
 */
export const LESSONS_QUERY = `*[_type == "lesson" && visible == true]{
  "id": key.current, "sectionId": section->key.current,
  "title": { "ar": title.ar, "en": title.en }, format, ageGroups, order, visible,
  format == "video" => { "playbackId": video.asset->playbackId },
  format == "game" => { "game": game->{ "id": key.current, bundleUrl, version, integrity } }
}`;

/** URL on Sanity's cached CDN API. Without a token it only ever returns published documents. */
export function queryUrl(config: SanityConfig, query: string): string {
  return `https://${config.projectId}.apicdn.sanity.io/${API_VERSION}/data/query/${config.dataset}?query=${encodeURIComponent(query)}`;
}

export type Fetch = (
  url: string,
  init?: { signal?: AbortSignal },
) => Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
}>;

export class ContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ContentError';
  }
}

/** Runs one published-only query and returns its `result`, with a timeout. */
async function runQuery(
  config: SanityConfig,
  query: string,
  fetchFn: Fetch,
  timeoutMs: number,
): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchFn(queryUrl(config, query), { signal: controller.signal });
    if (!res.ok) throw new ContentError(`Content API answered ${res.status}`);
    const body = await res.json();
    const result =
      body && typeof body === 'object' && 'result' in body
        ? (body as { result: unknown }).result
        : undefined;
    if (!Array.isArray(result)) throw new ContentError('Content API returned no result list');
    return result;
  } finally {
    clearTimeout(timer);
  }
}

/** Home sections from the admin panel, validated before the app sees them. */
export async function fetchSections(
  config: SanityConfig,
  fetchFn: Fetch,
  timeoutMs = 8000,
): Promise<Section[]> {
  return parseSections(await runQuery(config, SECTIONS_QUERY, fetchFn, timeoutMs)).sections;
}

/** Lessons from the admin panel, validated before the app sees them. */
export async function fetchLessons(
  config: SanityConfig,
  fetchFn: Fetch,
  timeoutMs = 8000,
): Promise<Lesson[]> {
  return parseLessons(await runQuery(config, LESSONS_QUERY, fetchFn, timeoutMs)).items;
}
