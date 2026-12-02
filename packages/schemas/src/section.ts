import { z } from 'zod';
import {
  AGE_GROUPS,
  CONTENT_KEY_PATTERN,
  SECTION_COLORS,
  SECTION_KINDS,
  type Section,
} from '@kidoo/core';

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

export interface ParsedSections {
  readonly sections: Section[];
  /** Entries that failed validation; dropped so one bad CMS entry never breaks a child's home screen. */
  readonly rejected: number;
}

/** Validates the section list from the CMS. Invalid entries are skipped and counted, duplicate ids keep the first. */
export function parseSections(input: unknown): ParsedSections {
  if (!Array.isArray(input)) return { sections: [], rejected: 1 };
  const seen = new Set<string>();
  const sections: Section[] = [];
  let rejected = 0;
  for (const raw of input) {
    const result = sectionSchema.safeParse(raw);
    if (!result.success || seen.has(result.data.id)) {
      rejected += 1;
      continue;
    }
    seen.add(result.data.id);
    sections.push(result.data);
  }
  return { sections, rejected };
}
