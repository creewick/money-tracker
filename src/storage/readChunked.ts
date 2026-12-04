import type { KeyValueStore } from './KeyValueStore';
import { readParts } from './readParts';

export async function readChunked(store: KeyValueStore, key: string): Promise<string | null> {
  return (await readParts(store, key))?.join('') ?? null;
}
