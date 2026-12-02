import type { Section } from '@kidoo/core';
import { parseSections } from '@kidoo/schemas';

/** Public, read-only identifiers of the Sanity project. Never a token: apps read published content only. */
export interface SanityConfig {
  readonly projectId: string;
  readonly dataset: string;
}

const API_VERSION = 'v2025-02-19';
const PROJECT_ID = /^[a-z0-9]{1,32}$/;
const DATASET = /^[a-z0-9][a-z0-9_-]{0,63}$/;

/** Reads the config from public env values; returns null (use bundled content) when not set up yet. */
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

/** Fetches home sections from the admin panel and validates them before the app sees them. */
export async function fetchSections(
  config: SanityConfig,
  fetchFn: Fetch,
  timeoutMs = 8000,
): Promise<Section[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchFn(queryUrl(config, SECTIONS_QUERY), { signal: controller.signal });
    if (!res.ok) throw new ContentError(`Content API answered ${res.status}`);
    const body = await res.json();
    const result =
      body && typeof body === 'object' && 'result' in body
        ? (body as { result: unknown }).result
        : undefined;
    if (!Array.isArray(result)) throw new ContentError('Content API returned no result list');
    return parseSections(result).sections;
  } finally {
    clearTimeout(timer);
  }
}
