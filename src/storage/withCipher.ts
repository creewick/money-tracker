import type { KeyValueStore } from './KeyValueStore';
import type { ValueCipher } from './ValueCipher';

export function withCipher(store: KeyValueStore, cipher: ValueCipher): KeyValueStore {
  return {
    get: (keys) => store.get(keys),
    set: (key, value) => store.set(key, value),
    remove: (keys) => store.remove(keys),
    keys: () => store.keys(),
    cipher,
  };
}
