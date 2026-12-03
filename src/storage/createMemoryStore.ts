import type { KeyValueStore } from './KeyValueStore';
import type { Snapshot } from './readSnapshot';

class MemoryStore implements KeyValueStore {
  private readonly items: Map<string, string>;

  constructor(snapshot: Snapshot) {
    this.items = new Map(Object.entries(snapshot));
  }

  get = (keys: readonly string[]): Promise<Snapshot> => Promise.resolve(pick(this.items, keys));

  keys = (): Promise<string[]> => Promise.resolve([...this.items.keys()]);

  set = (key: string, value: string): Promise<void> => {
    this.items.set(key, value);
    return Promise.resolve();
  };

  remove = (keys: readonly string[]): Promise<void> => {
    keys.forEach((key) => this.items.delete(key));
    return Promise.resolve();
  };
}

export function createMemoryStore(snapshot: Snapshot): KeyValueStore {
  return new MemoryStore(snapshot);
}

function pick(items: ReadonlyMap<string, string>, keys: readonly string[]): Snapshot {
  const found = keys.flatMap((key): [string, string][] => {
    const value = items.get(key);
    return value === undefined ? [] : [[key, value]];
  });
  return Object.fromEntries(found);
}
