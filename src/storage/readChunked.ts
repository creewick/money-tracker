import type { KeyValueStore } from './KeyValueStore';
import { partKey } from './partKey';
import { readPartCount } from './readPartCount';

export async function readChunked(store: KeyValueStore, key: string): Promise<string | null> {
  const count = await readPartCount(store, key);
  if (count === 0) return null;
  const keys = Array.from({ length: count }, (_, index) => partKey(key, index));
  const values = await store.get(keys);
  if (keys.some((part) => values[part] === undefined))
    throw new Error(`Повреждены данные «${key}»`);
  return keys.map((part) => values[part] ?? '').join('');
}
