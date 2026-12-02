// zod/mini: the same checks at a fraction of the download size (this runs on every home screen).
import * as z from 'zod/mini';
import { parseList } from './list';
import { CONTENT_KEY_PATTERN, SECTION_COLORS, SECTION_KINDS, type Section } from '@fanoos/core';

const text = z.string().check(z.trim(), z.minLength(1), z.maxLength(60));

export const sectionSchema = z.object({
  id: z.string().check(z.regex(CONTENT_KEY_PATTERN, 'lowercase letters, digits and dashes')),
  kind: z.enum(SECTION_KINDS),
  title: z.object({ ar: text, en: text }),
  color: z.enum(SECTION_COLORS),
  order: z.int().check(z.minimum(0), z.maximum(10_000)),
  visible: z.boolean(),
}) satisfies z.ZodMiniType<Section>;

/** Validates the section list from the CMS. Invalid entries are skipped and counted, duplicate ids keep the first. */
export function parseSections(input: unknown): ParsedSections {
  const { items, rejected } = parseList(sectionSchema, input);
  return { sections: items, rejected };
}

export interface ParsedSections {
  readonly sections: Section[];
  /** Entries that failed validation; dropped so one bad CMS entry never breaks a child's home screen. */
  readonly rejected: number;
}
