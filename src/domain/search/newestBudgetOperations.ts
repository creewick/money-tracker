import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { budgetAccounts } from '../summary/budgetAccounts';
import type { Ledger } from '../summary/Ledger';
import { operationRecords } from './operationRecords';

export function newestBudgetOperations(
  ledger: Ledger,
  categories: readonly Category[],
): StatementOperation[] {
  const cards = new Set(budgetAccounts(ledger, 'card').map((account) => account.id));
  const records = operationRecords(ledger, categories);
  return records.filter((r) => cards.has(r.accountId)).map((r) => r.operation);
}
