import { STORAGE_LIMITS } from './STORAGE_LIMITS';
import { StorageLimitError } from './StorageLimitError';

export function assertValidValue(key: string, value: string): void {
  if (value.length <= STORAGE_LIMITS.valueLength) return;
  const message = `Значение «${key}» длиннее ${String(STORAGE_LIMITS.valueLength)} символов`;
  throw new StorageLimitError('value-too-long', message);
}
