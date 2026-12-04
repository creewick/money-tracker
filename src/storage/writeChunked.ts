import type { ChunkHeader } from './ChunkHeader';
import type { KeyValueStore } from './KeyValueStore';
import { partKeys } from './partKeys';
import { readChunkHeader } from './readChunkHeader';
import { splitIntoChunks } from './splitIntoChunks';
import { STORAGE_LIMITS } from './STORAGE_LIMITS';
import { withKeyLock } from './withKeyLock';

export async function writeChunked(store: KeyValueStore, key: string, text: string): Promise<void> {
  await withKeyLock(key, () => replaceValue(store, key, text));
}

async function replaceValue(store: KeyValueStore, key: string, text: string): Promise<void> {
  const previous = await readChunkHeader(store, key);
  const parts = splitIntoChunks(text, STORAGE_LIMITS.valueLength);
  const next: ChunkHeader = { count: parts.length, slot: previous?.slot === 'a' ? 'b' : 'a' };
  const keys = partKeys(key, next);
  for (const [index, part] of parts.entries()) await store.set(keys[index] ?? key, part);
  await store.set(key, `${String(next.count)}${next.slot}`);
  if (previous !== null) await store.remove(partKeys(key, previous));
}
