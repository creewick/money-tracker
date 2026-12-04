import type { KeyValueStore } from './KeyValueStore';
import { writeChunked } from './writeChunked';

export async function writeJson(store: KeyValueStore, key: string, value: unknown): Promise<void> {
  const text = JSON.stringify(value);
  const stored = store.cipher === undefined ? text : await store.cipher.seal(key, text);
  await writeChunked(store, key, stored);
}
