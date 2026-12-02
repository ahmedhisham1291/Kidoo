import { useEffect } from 'react';
import { router } from 'expo-router';
import { directionForKey, isBackKey, pickNext } from './spatial';

const FOCUSABLE = 'button, a[href], [role="button"], [tabindex]:not([tabindex="-1"])';

function focusables(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
}

/**
 * Arrow-key (TV remote) navigation for the web build, used by Samsung and LG TV apps and by
 * keyboard users. Native Android TV / Apple TV have their own focus engine, so this is web-only.
 */
export function useRemoteNavigation(): void {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (isBackKey(event.key, event.keyCode)) {
        if (router.canGoBack()) {
          event.preventDefault();
          router.back();
        }
        return;
      }

      const direction = directionForKey(event.key);
      if (!direction) return;
      event.preventDefault();

      const all = focusables();
      const current = document.activeElement as HTMLElement | null;
      if (!current || !all.includes(current)) {
        all[0]?.focus();
        return;
      }
      const others = all.filter((el) => el !== current);
      const next = pickNext(
        current.getBoundingClientRect(),
        others.map((el) => el.getBoundingClientRect()),
        direction,
      );
      const el = next >= 0 ? others[next] : undefined;
      if (el) {
        el.focus();
        el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);
}
