import { STORAGE_LIMITS } from './STORAGE_LIMITS';
import { StorageLimitError } from './StorageLimitError';

export function assertValidKey(key: string): void {
  if (STORAGE_LIMITS.keyPattern.test(key)) return;
  throw new StorageLimitError('invalid-key', `Недопустимый ключ хранилища: «${key}»`);
}
