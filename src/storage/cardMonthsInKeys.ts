import { STORAGE_KEYS } from './STORAGE_KEYS';

const MONTH_SUFFIX = /^(\d{4})_(\d{2})$/;

export function cardMonthsInKeys(keys: readonly string[], accountId: string): string[] {
  const prefix = STORAGE_KEYS.cardMonthPrefix(accountId);
  return keys.flatMap((key) => {
    const match = key.startsWith(prefix) ? MONTH_SUFFIX.exec(key.slice(prefix.length)) : null;
    return match === null ? [] : [`${match[1] ?? ''}-${match[2] ?? ''}`];
  });
}
