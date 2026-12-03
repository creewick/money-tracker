import type { KeyValueStore } from './KeyValueStore';
import { withoutEmptyValues } from './withoutEmptyValues';

type LocalScope = { storage: Storage; prefix: string };

export function createLocalStore(storage: Storage, prefix: string): KeyValueStore {
  const scope = { storage, prefix };
  return {
    get: (keys) => Promise.resolve(readItems(scope, keys)),
    set: (key, value) => writeItem(scope, key, value),
    remove: (keys) => removeItems(scope, keys),
    keys: () => Promise.resolve(scopedKeys(scope)),
  };
}

function readItems(
  { storage, prefix }: LocalScope,
  keys: readonly string[],
): Record<string, string> {
  const entries = keys.map((key): [string, string] => [key, storage.getItem(prefix + key) ?? '']);
  return withoutEmptyValues(Object.fromEntries(entries));
}

function writeItem({ storage, prefix }: LocalScope, key: string, value: string): Promise<void> {
  storage.setItem(prefix + key, value);
  return Promise.resolve();
}

function removeItems({ storage, prefix }: LocalScope, keys: readonly string[]): Promise<void> {
  keys.forEach((key) => {
    storage.removeItem(prefix + key);
  });
  return Promise.resolve();
}

function scopedKeys({ storage, prefix }: LocalScope): string[] {
  const all = Array.from({ length: storage.length }, (_, index) => storage.key(index) ?? '');
  return all.filter((key) => key.startsWith(prefix)).map((key) => key.slice(prefix.length));
}
