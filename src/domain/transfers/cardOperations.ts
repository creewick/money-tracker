import type { StatementOperation } from '../statement/StatementOperation';
import type { Ledger } from '../summary/Ledger';

export function cardOperations(ledger: Ledger, accountId: string): StatementOperation[] {
  const months = [...(ledger.cardMonths.get(accountId)?.values() ?? [])];
  return months.flatMap((month) => month.operations);
}
