import type { z } from 'zod';
import type { KeyValueStore } from './KeyValueStore';
import { readChunked } from './readChunked';

export async function readJson<T extends z.ZodType>(
  store: KeyValueStore,
  key: string,
  schema: T,
): Promise<z.output<T> | null> {
  const stored = await readChunked(store, key);
  if (stored === null) return null;
  const text = store.cipher === undefined ? stored : await store.cipher.open(key, stored);
  return schema.parse(JSON.parse(text));
}
