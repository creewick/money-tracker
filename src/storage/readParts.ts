import type { KeyValueStore } from './KeyValueStore';
import { partKeys } from './partKeys';
import { readChunkHeader } from './readChunkHeader';

export async function readParts(store: KeyValueStore, key: string): Promise<string[] | null> {
  const header = await readChunkHeader(store, key);
  if (header === null) return null;
  const keys = partKeys(key, header);
  const values = await store.get(keys);
  return keys.map((part) => requirePart(values[part], key));
}

function requirePart(value: string | undefined, key: string): string {
  if (value === undefined) throw new Error(`Повреждены данные «${key}»`);
  return value;
}
