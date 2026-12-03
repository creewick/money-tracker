import { lastMonths } from '../dates/lastMonths';
import type { Ledger } from './Ledger';
import { totalBalanceOn } from './totalBalanceOn';

export function depositMonthEnds(ledger: Ledger, month: string, count: number): (number | null)[] {
  const deposits = ledger.accounts.filter((account) => account.kind === 'deposit');
  return lastMonths(month, count).map((m) => totalBalanceOn(ledger, deposits, `${m}-31`));
}
