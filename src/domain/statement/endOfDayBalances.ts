import type { DatedValue } from '../dates/DatedValue';

type BalanceAfter = { date: string; balanceAfter: number };

export function endOfDayBalances(
  from: string,
  opening: number,
  rows: readonly BalanceAfter[],
): DatedValue[] {
  const byDay = new Map<string, number>([[from, opening]]);
  rows.forEach((row) => byDay.set(row.date, row.balanceAfter));
  return [...byDay].map(([date, value]) => ({ date, value })).sort(byDate);
}

function byDate(a: DatedValue, b: DatedValue): number {
  return a.date.localeCompare(b.date);
}
