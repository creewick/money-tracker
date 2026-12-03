import type { Account } from '../accounts/Account';
import type { DatedValue } from '../dates/DatedValue';
import { accountMonths } from './accountMonths';
import type { Ledger } from './Ledger';

export function accountSeries(ledger: Ledger, account: Account): DatedValue[] {
  if (account.kind === 'deposit') return [...(ledger.deposits.get(account.id)?.balances ?? [])];
  const balances = accountMonths(ledger, account.id).flatMap((month) => month.balances);
  return balances.sort((a, b) => a.date.localeCompare(b.date));
}
