import type { KeyValueStore } from './KeyValueStore';

const KEYS_PER_CALL = 100;

export type Snapshot = Record<string, string>;

export async function readSnapshot(store: KeyValueStore): Promise<Snapshot> {
  const keys = await store.keys();
  const batches = Array.from({ length: Math.ceil(keys.length / KEYS_PER_CALL) }, (_, index) =>
    keys.slice(index * KEYS_PER_CALL, (index + 1) * KEYS_PER_CALL),
  );
  const parts = await Promise.all(batches.map((batch) => store.get(batch)));
  return Object.fromEntries(parts.flatMap((part) => Object.entries(part)));
}
