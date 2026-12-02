import type * as z from 'zod/mini';

export interface ParsedList<T> {
  readonly items: T[];
  /** Entries that failed validation or repeated an id; dropped so one bad CMS entry never breaks a screen. */
  readonly rejected: number;
}

/** Validates a CMS list item by item. Invalid entries are skipped and counted; duplicate ids keep the first. */
export function parseList<T extends { readonly id: string }>(
  schema: z.ZodMiniType<T>,
  input: unknown,
): ParsedList<T> {
  if (!Array.isArray(input)) return { items: [], rejected: 1 };
  const seen = new Set<string>();
  const items: T[] = [];
  let rejected = 0;
  for (const raw of input) {
    const result = schema.safeParse(raw);
    if (!result.success || seen.has(result.data.id)) {
      rejected += 1;
      continue;
    }
    seen.add(result.data.id);
    items.push(result.data);
  }
  return { items, rejected };
}
