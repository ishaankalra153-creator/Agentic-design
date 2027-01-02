import { useSyncExternalStore } from 'react';

/** Whether a CSS media query matches, kept up to date. `false` on the server. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (change) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', change);
      return () => list.removeEventListener('change', change);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Phone-sized layouts: narrower than 48rem. */
export function useCompact(): boolean {
  return useMediaQuery('(max-width: 47.99rem)');
}
