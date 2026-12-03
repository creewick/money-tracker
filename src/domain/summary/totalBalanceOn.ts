import type { Account } from '../accounts/Account';
import { valueOn } from '../dates/valueOn';
import { roundMoney } from '../money/roundMoney';
import { accountSeries } from './accountSeries';
import type { Ledger } from './Ledger';

export function totalBalanceOn(
  ledger: Ledger,
  accounts: readonly Account[],
  date: string,
): number | null {
  const values = accounts.map((account) => valueOn(accountSeries(ledger, account), date));
  const known = values.filter((value) => value !== null);
  return known.length === 0 ? null : roundMoney(known.reduce((sum, value) => sum + value, 0));
}
