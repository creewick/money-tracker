import type { KeyValueStore } from './KeyValueStore';
import { partKey } from './partKey';
import { readPartCount } from './readPartCount';
import { splitIntoChunks } from './splitIntoChunks';
import { STORAGE_LIMITS } from './STORAGE_LIMITS';

export async function writeChunked(store: KeyValueStore, key: string, text: string): Promise<void> {
  const parts = splitIntoChunks(text, STORAGE_LIMITS.valueLength);
  const previous = await readPartCount(store, key);
  await Promise.all(parts.map((part, index) => store.set(partKey(key, index), part)));
  await store.set(key, String(parts.length));
  await removeStaleParts(store, key, { previous, current: parts.length });
}

type PartCounts = { previous: number; current: number };

async function removeStaleParts(
  store: KeyValueStore,
  key: string,
  counts: PartCounts,
): Promise<void> {
  const stale = Math.max(0, counts.previous - counts.current);
  if (stale === 0) return;
  const keys = Array.from({ length: stale }, (_, offset) => partKey(key, counts.current + offset));
  await store.remove(keys);
}
