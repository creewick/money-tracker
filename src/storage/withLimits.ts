import type { KeyValueStore } from './KeyValueStore';
import { LimitedStore } from './LimitedStore';

export function withLimits(store: KeyValueStore): KeyValueStore {
  return new LimitedStore(store);
}
