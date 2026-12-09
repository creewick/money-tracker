import type { Purchase } from './Purchase';

export function dailySpending(purchases: readonly Purchase[]): Map<string, number> {
  const sums = new Map<string, number>();
  for (const { record, amount } of purchases) {
    const { date } = record.operation;
    sums.set(date, (sums.get(date) ?? 0) + amount);
  }
  return sums;
}
