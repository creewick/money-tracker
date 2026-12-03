import { roundMoney } from '../../../money/roundMoney';
import type { DepositRow } from './DepositRow';
import { StatementError } from '../../StatementError';

const TOLERANCE = 0.01;

export function verifyDepositRows(
  opening: number,
  rows: readonly DepositRow[],
  closing: number,
): void {
  const final = rows.reduce(applyRow, opening);
  if (!sameMoney(final, closing)) throw new StatementError('Не сходится итог выписки депозита');
}

function applyRow(running: number, row: DepositRow): number {
  const next = roundMoney(running + row.amount);
  if (!sameMoney(next, row.balanceAfter)) {
    throw new StatementError('Не сходятся остатки в выписке депозита');
  }
  return next;
}

function sameMoney(a: number, b: number): boolean {
  return Math.abs(a - b) <= TOLERANCE;
}
