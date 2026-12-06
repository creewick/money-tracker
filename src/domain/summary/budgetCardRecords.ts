import type { Category } from '../categories/Category';
import type { OperationRecord } from '../search/OperationRecord';
import { operationRecords } from '../search/operationRecords';
import { budgetAccounts } from './budgetAccounts';
import type { Ledger } from './Ledger';

export function budgetCardRecords(
  ledger: Ledger,
  categories: readonly Category[],
): OperationRecord[] {
  const ids = new Set(budgetAccounts(ledger, 'card').map((account) => account.id));
  return operationRecords(ledger, categories).filter((record) => ids.has(record.accountId));
}
