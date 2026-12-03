import { assertRoomForKey } from './assertRoomForKey';
import { assertValidKey } from './assertValidKey';
import { assertValidValue } from './assertValidValue';
import type { KeyValueStore } from './KeyValueStore';

export function withLimits(store: KeyValueStore): KeyValueStore {
  return {
    get: async (keys) => store.get(validKeys(keys)),
    set: async (key, value) => limitedSet(store, key, value),
    remove: async (keys) => store.remove(validKeys(keys)),
    keys: async () => store.keys(),
  };
}

function validKeys(keys: readonly string[]): readonly string[] {
  keys.forEach(assertValidKey);
  return keys;
}

async function limitedSet(store: KeyValueStore, key: string, value: string): Promise<void> {
  assertValidKey(key);
  assertValidValue(key, value);
  await assertRoomForKey(store, key);
  await store.set(key, value);
}
