import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';
import { isOwnTransfer } from './isOwnTransfer';

export function spendingOn(operations: readonly StatementOperation[], date: string): number {
  const spent = operations.filter((o) => o.date === date && o.amount < 0 && !isOwnTransfer(o));
  return roundMoney(spent.reduce((sum, o) => sum - o.amount, 0));
}
