import type { KeyValueStore } from './KeyValueStore';
import { writeChunked } from './writeChunked';

export async function writeJson(store: KeyValueStore, key: string, value: unknown): Promise<void> {
  await writeChunked(store, key, JSON.stringify(value));
}
