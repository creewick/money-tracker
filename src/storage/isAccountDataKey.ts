import { STORAGE_KEYS } from './STORAGE_KEYS';

export function isAccountDataKey(key: string, accountId: string): boolean {
  const deposit = STORAGE_KEYS.depositHistory(accountId);
  const isDeposit = key === deposit || key.startsWith(`${deposit}_`);
  return isDeposit || key.startsWith(STORAGE_KEYS.cardMonthPrefix(accountId));
}
