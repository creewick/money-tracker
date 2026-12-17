import type * as z from 'zod/mini';
import { firstReadablePrefix } from './firstReadablePrefix';
import type { KeyValueStore } from './KeyValueStore';
import { readParts } from './readParts';

export async function readJson<T extends z.ZodMiniType>(
  store: KeyValueStore,
  key: string,
  schema: T,
): Promise<z.output<T> | null> {
  const parts = await readParts(store, key);
  return parts === null ? null : firstReadablePrefix(parts, jsonReader(store, key, schema));
}

function jsonReader<T extends z.ZodMiniType>(store: KeyValueStore, key: string, schema: T) {
  return async (stored: string): Promise<z.output<T>> => {
    const text = store.cipher === undefined ? stored : await store.cipher.open(key, stored);
    return schema.parse(JSON.parse(text));
  };
}
