import { describe, expect, it, vi } from 'vitest';
import { createGameClient } from './client';
import { parseGameMessage, parseHostMessage } from './protocol';

describe('parseGameMessage', () => {
  it('accepts the three allowed messages, as objects or JSON strings', () => {
    expect(parseGameMessage({ type: 'fanoos:ready', protocol: 1 })).toEqual({
      type: 'fanoos:ready',
      protocol: 1,
    });
    expect(parseGameMessage('{"type":"fanoos:complete","correct":4,"total":5}')).toEqual({
      type: 'fanoos:complete',
      correct: 4,
      total: 5,
    });
    expect(parseGameMessage({ type: 'fanoos:exit' })).toEqual({ type: 'fanoos:exit' });
  });

  it('rejects impossible scores, unknown types and junk', () => {
    expect(parseGameMessage({ type: 'fanoos:complete', correct: 6, total: 5 })).toBeNull();
    expect(parseGameMessage({ type: 'fanoos:complete', correct: 1.5, total: 5 })).toBeNull();
    expect(parseGameMessage({ type: 'fanoos:openUrl', url: 'https://x' })).toBeNull();
    expect(parseGameMessage('not json')).toBeNull();
    expect(parseGameMessage('x'.repeat(5000))).toBeNull();
  });

  it('strips unexpected fields', () => {
    expect(parseGameMessage({ type: 'fanoos:exit', url: 'https://x' })).toEqual({
      type: 'fanoos:exit',
    });
  });
});

describe('parseHostMessage', () => {
  it('validates language and age group', () => {
    const init = { type: 'fanoos:init', protocol: 1, language: 'ar', ageGroup: '3-5' };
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
    expect(postMessage).toHaveBeenCalledWith('{"type":"fanoos:complete","correct":3,"total":5}');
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
    expect(parentPost).toHaveBeenCalledWith({ type: 'fanoos:ready', protocol: 1 }, '*');

    const onInit = vi.fn();
    client.onInit(onInit);
    listener?.({ data: { type: 'fanoos:init', protocol: 1, language: 'en', ageGroup: '6-7' } });
    listener?.({ data: { type: 'fanoos:init', protocol: 1, language: 'ar', ageGroup: '3-5' } });
    listener?.({ data: 'garbage' });
    expect(onInit).toHaveBeenCalledTimes(1);
    expect(onInit).toHaveBeenCalledWith(expect.objectContaining({ language: 'en' }));
  });
});
