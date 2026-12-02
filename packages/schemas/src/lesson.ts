import * as z from 'zod/mini';
import { CONTENT_KEY_PATTERN, type Lesson } from '@fanoos/core';
import { parseList, type ParsedList } from './list';

const key = z.string().check(z.regex(CONTENT_KEY_PATTERN));
const text = z.string().check(z.trim(), z.minLength(1), z.maxLength(60));

const base = {
  id: key,
  sectionId: key,
  title: z.object({ ar: text, en: text }),
  order: z.int().check(z.minimum(0), z.maximum(10_000)),
  visible: z.boolean(),
};

/** Only HTTPS game bundles are ever loaded. */
const httpsUrl = z.url().check(z.refine((u) => u.startsWith('https://'), 'must be https'));

export const gameRefSchema = z.object({
  id: key,
  bundleUrl: httpsUrl,
  version: z.string().check(z.regex(/^\d+\.\d+\.\d+$/)),
  integrity: z.string().check(z.regex(/^sha384-[A-Za-z0-9+/]{64}$/)),
});

export const lessonSchema = z.discriminatedUnion('format', [
  z.object({
    ...base,
    format: z.literal('video'),
    playbackId: z.string().check(z.regex(/^[A-Za-z0-9]{1,128}$/)),
  }),
  z.object({ ...base, format: z.literal('game'), game: gameRefSchema }),
]) satisfies z.ZodMiniType<Lesson>;

/** Validates lessons from the CMS; invalid entries (e.g. a video still processing) are skipped. */
export function parseLessons(input: unknown): ParsedList<Lesson> {
  return parseList(lessonSchema, input);
}
