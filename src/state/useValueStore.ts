import { useSyncExternalStore } from 'react';
import type { ValueStore } from './ValueStore';

export function useValueStore<T>(store: ValueStore<T>): T {
  return useSyncExternalStore(store.subscribe, store.get);
}
