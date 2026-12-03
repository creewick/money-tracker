import type { KeyValueStore } from './KeyValueStore';
import { STORAGE_LIMITS } from './STORAGE_LIMITS';
import { StorageLimitError } from './StorageLimitError';

export async function assertRoomForKey(store: KeyValueStore, key: string): Promise<void> {
  const keys = await store.keys();
  if (keys.includes(key) || keys.length < STORAGE_LIMITS.keyCount) return;
  const message = `В хранилище уже ${String(STORAGE_LIMITS.keyCount)} ключей`;
  throw new StorageLimitError('too-many-keys', message);
}
