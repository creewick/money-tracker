import { describe, expect, it } from 'vitest';
import { createMemoryStore } from './createMemoryStore';
import type { KeyValueStore } from './KeyValueStore';
import { readJson } from './readJson';
import { readSnapshot } from './readSnapshot';
import { writeJson } from './writeJson';
import * as z from 'zod/mini';

function countingStore(source: KeyValueStore): { store: KeyValueStore; calls: () => number } {
  let calls = 0;
  const store: KeyValueStore = {
    ...source,
    get: (keys) => {
      calls += 1;
      return source.get(keys);
    },
    keys: () => {
      calls += 1;
      return source.keys();
    },
  };
  return { store, calls: () => calls };
}

describe('storage snapshot', () => {
  it('reads every stored value in a few calls, however many keys there are', async () => {
    const source = createMemoryStore({});
    const keys = Array.from({ length: 250 }, (_, i) => `k${String(i)}`);
    await Promise.all(keys.map((key) => source.set(key, key.toUpperCase())));
    const { store, calls } = countingStore(source);
    const snapshot = await readSnapshot(store);
    expect(Object.keys(snapshot)).toHaveLength(250);
    expect(snapshot.k42).toBe('K42');
    expect(calls()).toBe(4);
  });

  it('serves chunked JSON back from the snapshot', async () => {
    const source = createMemoryStore({});
    await writeJson(source, 'accounts', { name: 'x'.repeat(9000) });
    const memory = createMemoryStore(await readSnapshot(source));
    const read = await readJson(memory, 'accounts', z.object({ name: z.string() }));
    expect(read?.name).toHaveLength(9000);
  });
});
