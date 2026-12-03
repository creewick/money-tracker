import type { StatementOperation } from '../statement/StatementOperation';
import { accountMonths } from './accountMonths';
import { budgetAccounts } from './budgetAccounts';
import type { Ledger } from './Ledger';

export function budgetCardOperations(ledger: Ledger): StatementOperation[] {
  return budgetAccounts(ledger, 'card').flatMap((account) =>
    accountMonths(ledger, account.id).flatMap((month) => month.operations),
  );
}
