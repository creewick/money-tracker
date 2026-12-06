import type { DatedValue } from '../dates/DatedValue';
import { roundMoney } from '../money/roundMoney';

type Dated = { date: string; amount: number };

export function sumByDay(rows: readonly Dated[]): DatedValue[] {
  const byDay = new Map<string, number>();
  rows.forEach((row) => byDay.set(row.date, roundMoney((byDay.get(row.date) ?? 0) + row.amount)));
  return [...byDay]
    .map(([date, value]) => ({ date, value }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
