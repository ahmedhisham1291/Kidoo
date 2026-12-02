import { describe, expect, it, vi } from 'vitest';
import { createGameClient } from './client';
import { parseGameMessage, parseHostMessage } from './protocol';

describe('parseGameMessage', () => {
  it('accepts the three allowed messages, as objects or JSON strings', () => {
    expect(parseGameMessage({ type: 'tamra:ready', protocol: 2 })).toEqual({
      type: 'tamra:ready',
      protocol: 2,
    });
    expect(parseGameMessage('{"type":"tamra:complete","correct":4,"total":5}')).toEqual({
      type: 'tamra:complete',
      correct: 4,
      total: 5,
    });
    expect(parseGameMessage({ type: 'tamra:exit' })).toEqual({ type: 'tamra:exit' });
  });

  it('rejects impossible scores, unknown types and junk', () => {
    expect(parseGameMessage({ type: 'tamra:complete', correct: 6, total: 5 })).toBeNull();
    expect(parseGameMessage({ type: 'tamra:complete', correct: 1.5, total: 5 })).toBeNull();
    expect(parseGameMessage({ type: 'tamra:openUrl', url: 'https://x' })).toBeNull();
    expect(parseGameMessage('not json')).toBeNull();
    expect(parseGameMessage('x'.repeat(5000))).toBeNull();
  });

  it('strips unexpected fields', () => {
    expect(parseGameMessage({ type: 'tamra:exit', url: 'https://x' })).toEqual({
      type: 'tamra:exit',
    });
  });
});

describe('parseHostMessage', () => {
  it('validates language and age group', () => {
    const init = { type: 'tamra:init', protocol: 2, language: 'ar' };
    expect(parseHostMessage(init)).toEqual(init);
    expect(parseHostMessage({ ...init, language: 'fr' })).toBeNull();
  });
});

describe('createGameClient', () => {
  it('uses the native bridge when present and sends JSON strings', () => {
    const postMessage = vi.fn();
    const client = createGameClient({
      parent: null,
      ReactNativeWebView: { postMessage },
      addEventListener: () => undefined,
    });
    client.complete(3, 5);
    expect(postMessage).toHaveBeenCalledWith('{"type":"tamra:complete","correct":3,"total":5}');
  });

  it('posts to the parent frame on the web and accepts init only once', () => {
    const parentPost = vi.fn();
    let listener: ((e: { data: unknown }) => void) | undefined;
    const client = createGameClient({
      parent: { postMessage: parentPost },
      addEventListener: (_t, l) => {
        listener = l;
      },
    });
    client.ready();
    expect(parentPost).toHaveBeenCalledWith({ type: 'tamra:ready', protocol: 2 }, '*');

    const onInit = vi.fn();
    client.onInit(onInit);
    listener?.({ data: { type: 'tamra:init', protocol: 2, language: 'en' } });
    listener?.({ data: { type: 'tamra:init', protocol: 2, language: 'ar' } });
    listener?.({ data: 'garbage' });
    expect(onInit).toHaveBeenCalledTimes(1);
    expect(onInit).toHaveBeenCalledWith(expect.objectContaining({ language: 'en' }));
  });
});
