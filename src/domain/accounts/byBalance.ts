import type { Account } from './Account';

const worth = (account: Account): number => account.balance?.value ?? -Infinity;

export function byBalance(accounts: readonly Account[]): Account[] {
  return [...accounts].sort((a, b) => worth(b) - worth(a));
}
