import { monthOf } from '../dates/monthOf';
import { accountSeries } from '../summary/accountSeries';
import type { Ledger } from '../summary/Ledger';

export function firstDepositMonth(ledger: Ledger, today: string): string {
  const dates = ledger.accounts
    .filter((account) => account.kind === 'deposit')
    .flatMap((account) => accountSeries(ledger, account).map((point) => point.date));
  return monthOf(dates.sort()[0] ?? today);
}
