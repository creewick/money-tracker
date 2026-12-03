import { assertRoomForKey } from './assertRoomForKey';
import { assertValidKey } from './assertValidKey';
import { assertValidValue } from './assertValidValue';
import type { KeyValueStore } from './KeyValueStore';

export class LimitedStore implements KeyValueStore {
  private readonly store: KeyValueStore;
  private known: Promise<Set<string>> | null = null;

  constructor(store: KeyValueStore) {
    this.store = store;
  }

  get = async (keys: readonly string[]): Promise<Record<string, string>> =>
    this.store.get(validKeys(keys));

  keys = async (): Promise<string[]> => this.store.keys();

  set = async (key: string, value: string): Promise<void> => {
    assertValidKey(key);
    assertValidValue(key, value);
    const known = await this.knownKeys();
    assertRoomForKey(known, key);
    await this.store.set(key, value);
    known.add(key);
  };

  remove = async (keys: readonly string[]): Promise<void> => {
    await this.store.remove(validKeys(keys));
    const known = await this.knownKeys();
    keys.forEach((key) => known.delete(key));
  };

  private knownKeys(): Promise<Set<string>> {
    this.known ??= this.store.keys().then((keys) => new Set(keys));
    return this.known;
  }
}

function validKeys(keys: readonly string[]): readonly string[] {
  keys.forEach(assertValidKey);
  return keys;
}
