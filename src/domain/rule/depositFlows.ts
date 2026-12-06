import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';
import { depositTransfers } from './depositTransfers';
import type { DepositMoves } from './DepositMoves';

export function depositFlows(
  operations: readonly StatementOperation[],
  month: string,
): DepositMoves {
  const own = depositTransfers(operations, month);
  const sum = (sign: number): number =>
    own.reduce((total, o) => total + Math.max(0, o.amount * sign), 0);
  return { put: roundMoney(sum(-1)), took: roundMoney(sum(1)) };
}
