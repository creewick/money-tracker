import { STORAGE_LIMITS } from './STORAGE_LIMITS';
import { StorageLimitError } from './StorageLimitError';

export function assertRoomForKey(known: ReadonlySet<string>, key: string): void {
  if (known.has(key) || known.size < STORAGE_LIMITS.keyCount) return;
  const message = `В хранилище уже ${String(STORAGE_LIMITS.keyCount)} ключей`;
  throw new StorageLimitError('too-many-keys', message);
}
