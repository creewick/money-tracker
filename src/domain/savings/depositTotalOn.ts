import type { Ledger } from '../summary/Ledger';
import { totalBalanceOn } from '../summary/totalBalanceOn';

export function depositTotalOn(ledger: Ledger, date: string): number | null {
  const deposits = ledger.accounts.filter((account) => account.kind === 'deposit');
  return totalBalanceOn(ledger, deposits, date);
}
