import { z } from 'zod';
import { parseList } from './list';
import {
  AGE_GROUPS,
  CONTENT_KEY_PATTERN,
  SECTION_COLORS,
  SECTION_KINDS,
  type Section,
} from '@fanoos/core';

const text = z.string().trim().min(1).max(60);

export const sectionSchema = z.object({
  id: z.string().regex(CONTENT_KEY_PATTERN, 'lowercase letters, digits and dashes'),
  kind: z.enum(SECTION_KINDS),
  title: z.object({ ar: text, en: text }),
  color: z.enum(SECTION_COLORS),
  ageGroups: z.array(z.enum(AGE_GROUPS)).min(1),
  order: z.number().int().min(0).max(10_000),
  visible: z.boolean(),
}) satisfies z.ZodType<Section>;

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
