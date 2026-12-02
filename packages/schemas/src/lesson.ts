import { z } from 'zod';
import { AGE_GROUPS, CONTENT_KEY_PATTERN, type Lesson } from '@fanoos/core';
import { parseList, type ParsedList } from './list';

const key = z.string().regex(CONTENT_KEY_PATTERN);
const text = z.string().trim().min(1).max(60);

const base = {
  id: key,
  sectionId: key,
  title: z.object({ ar: text, en: text }),
  ageGroups: z.array(z.enum(AGE_GROUPS)).min(1),
  order: z.number().int().min(0).max(10_000),
  visible: z.boolean(),
};

/** Only HTTPS game bundles are ever loaded. */
const httpsUrl = z
  .string()
  .url()
  .refine((u) => u.startsWith('https://'), 'must be https');

export const gameRefSchema = z.object({
  id: key,
  bundleUrl: httpsUrl,
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  integrity: z.string().regex(/^sha384-[A-Za-z0-9+/]{64}$/),
});

export const lessonSchema = z.discriminatedUnion('format', [
  z.object({
    ...base,
    format: z.literal('video'),
    playbackId: z.string().regex(/^[A-Za-z0-9]{1,128}$/),
  }),
  z.object({ ...base, format: z.literal('game'), game: gameRefSchema }),
]) satisfies z.ZodType<Lesson>;

/** Validates lessons from the CMS; invalid entries (e.g. a video still processing) are skipped. */
export function parseLessons(input: unknown): ParsedList<Lesson> {
  return parseList(lessonSchema, input);
}
