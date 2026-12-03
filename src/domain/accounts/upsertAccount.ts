import type { Account } from './Account';

export function upsertAccount(accounts: readonly Account[], account: Account): Account[] {
  const exists = accounts.some((a) => a.id === account.id);
  if (!exists) return [...accounts, account];
  return accounts.map((a) => (a.id === account.id ? account : a));
}
