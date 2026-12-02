import { z } from 'zod';
import { AGE_GROUPS } from '@fanoos/core';
import { LANGUAGES } from '@fanoos/i18n';

/**
 * The only conversation allowed between a game and the app. Games run sandboxed (iframe or
 * WebView) and can do exactly three things: say they are ready, report a score, or ask to exit.
 * Both sides validate every message; anything else is ignored.
 */
export const PROTOCOL_VERSION = 1;
const MAX_MESSAGE_CHARS = 2_000;

export const hostMessageSchema = z.object({
  type: z.literal('fanoos:init'),
  protocol: z.literal(PROTOCOL_VERSION),
  language: z.enum(LANGUAGES),
  ageGroup: z.enum(AGE_GROUPS),
});
export type HostMessage = z.infer<typeof hostMessageSchema>;

export const gameMessageSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('fanoos:ready'), protocol: z.literal(PROTOCOL_VERSION) }),
  z
    .object({
      type: z.literal('fanoos:complete'),
      correct: z.number().int().min(0).max(1_000),
      total: z.number().int().min(1).max(1_000),
    })
    .refine((m) => m.correct <= m.total, 'correct cannot exceed total'),
  z.object({ type: z.literal('fanoos:exit') }),
]);
export type GameMessage = z.infer<typeof gameMessageSchema>;

/** Accepts a message object or its JSON string (React Native WebView sends strings). */
function decode(raw: unknown): unknown {
  if (typeof raw !== 'string') return raw;
  if (raw.length > MAX_MESSAGE_CHARS) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

export function parseGameMessage(raw: unknown): GameMessage | null {
  const result = gameMessageSchema.safeParse(decode(raw));
  return result.success ? result.data : null;
}

export function parseHostMessage(raw: unknown): HostMessage | null {
  const result = hostMessageSchema.safeParse(decode(raw));
  return result.success ? result.data : null;
}
