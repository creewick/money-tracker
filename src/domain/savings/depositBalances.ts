import type { Ledger } from '../summary/Ledger';
import { totalBalanceOn } from '../summary/totalBalanceOn';
import type { DepositBalance } from './DepositBalance';

export function depositBalances(ledger: Ledger, date: string): DepositBalance[] {
  return ledger.accounts
    .filter((account) => account.kind === 'deposit')
    .map((account) => ({ account, value: totalBalanceOn(ledger, [account], date) }));
}
