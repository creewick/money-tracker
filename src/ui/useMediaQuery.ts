import { useCallback, useSyncExternalStore } from 'react';
import { listen } from './listen';

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (notify: () => void) => listen(window.matchMedia(query), 'change', notify),
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}
