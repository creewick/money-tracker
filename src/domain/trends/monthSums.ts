import type { Purchase } from './Purchase';
import { TRENDS } from './TRENDS';

export function monthSums(list: readonly Purchase[]): Map<string, number> {
  const sums = new Map<string, number>();
  for (const { categoryId, amount } of list) {
    sums.set(categoryId, (sums.get(categoryId) ?? 0) + amount);
    sums.set(TRENDS.total, (sums.get(TRENDS.total) ?? 0) + amount);
  }
  return sums;
}
