import type { Account } from '../domain/accounts/Account';
import { formatMoney } from '../domain/format/formatMoney';

export function accountBalanceText(account: Account): string {
  return account.balance === null ? '—' : formatMoney(account.balance.value);
}
