import type { DatedValue } from '../../../dates/DatedValue';
import type { DepositRow } from './DepositRow';

export function endOfDayBalances(
  from: string,
  opening: number,
  rows: readonly DepositRow[],
): DatedValue[] {
  const byDay = new Map<string, number>([[from, opening]]);
  rows.forEach((row) => byDay.set(row.date, row.balanceAfter));
  return [...byDay].map(([date, value]) => ({ date, value })).sort(byDate);
}

function byDate(a: DatedValue, b: DatedValue): number {
  return a.date.localeCompare(b.date);
}
