import { byteLength } from './byteLength';
import { STORAGE_LIMITS } from './STORAGE_LIMITS';
import { StorageLimitError } from './StorageLimitError';

export function assertValidValue(key: string, value: string): void {
  if (byteLength(value) <= STORAGE_LIMITS.valueLength) return;
  const message = `Значение «${key}» больше ${String(STORAGE_LIMITS.valueLength)} байт`;
  throw new StorageLimitError('value-too-long', message);
}
