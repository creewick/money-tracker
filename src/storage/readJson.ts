import type { z } from 'zod';
import type { KeyValueStore } from './KeyValueStore';
import { readChunked } from './readChunked';

export async function readJson<T extends z.ZodType>(
  store: KeyValueStore,
  key: string,
  schema: T,
): Promise<z.output<T> | null> {
  const text = await readChunked(store, key);
  if (text === null) return null;
  const json: unknown = JSON.parse(text);
  return schema.parse(json);
}
