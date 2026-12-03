import { accountMonths } from './accountMonths';
import { budgetAccounts } from './budgetAccounts';
import type { Ledger } from './Ledger';

export function lastStatementDate(ledger: Ledger): string | null {
  const ends = budgetAccounts(ledger, 'card').flatMap((account) => sourceEnds(ledger, account.id));
  return ends.sort().at(-1) ?? null;
}

function sourceEnds(ledger: Ledger, accountId: string): string[] {
  return accountMonths(ledger, accountId).flatMap((month) => month.sources.map((s) => s.to));
}
