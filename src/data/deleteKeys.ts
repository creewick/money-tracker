import type { KeyValueStore } from '../storage/KeyValueStore';

export async function deleteKeys(
  store: KeyValueStore,
  matches: (key: string) => boolean,
): Promise<void> {
  const keys = (await store.keys()).filter(matches);
  if (keys.length > 0) await store.remove(keys);
}
