import type { Account } from '../accounts/Account';
import type { AccountKind } from '../accounts/AccountKind';
import type { Ledger } from './Ledger';

export function budgetAccounts(ledger: Ledger, kind?: AccountKind): Account[] {
  return ledger.accounts.filter((a) => a.inBudget && (kind === undefined || a.kind === kind));
}
