import type { Category } from '../categories/Category';
import { categoryOf } from '../categories/categoryOf';
import type { CardMonth } from '../ledger/CardMonth';
import { merchantKey } from '../merchants/merchantKey';
import type { StatementOperation } from '../statement/StatementOperation';
import type { Ledger } from '../summary/Ledger';
import type { OperationRecord } from './OperationRecord';
import { interestRecords } from './interestRecords';

type Categories = readonly Category[];

export function operationRecords(ledger: Ledger, categories: Categories): OperationRecord[] {
  const cards = [...ledger.cardMonths].flatMap(([accountId, months]) =>
    accountOperations(months)
      .reverse()
      .map((operation) => toRecord(operation, accountId, categories)),
  );
  const records = [...cards, ...interestRecords(ledger)];
  return records.sort((a, b) => b.operation.date.localeCompare(a.operation.date));
}

function accountOperations(months: ReadonlyMap<string, CardMonth>): StatementOperation[] {
  return [...months.values()].flatMap((month) => month.operations);
}

function toRecord(
  operation: StatementOperation,
  accountId: string,
  categories: Categories,
): OperationRecord {
  const categoryId = categoryOf(operation, categories);
  return { operation, accountId, categoryId, merchantKey: merchantKey(operation) };
}
