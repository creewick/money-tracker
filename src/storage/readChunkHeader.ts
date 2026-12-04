import type { ChunkHeader } from './ChunkHeader';
import type { KeyValueStore } from './KeyValueStore';
import { parseChunkHeader } from './parseChunkHeader';

export async function readChunkHeader(
  store: KeyValueStore,
  key: string,
): Promise<ChunkHeader | null> {
  return parseChunkHeader((await store.get([key]))[key]);
}
