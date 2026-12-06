import type { Amounts } from './Amounts';
import type { Purchase } from './Purchase';

export function monthAmounts(list: readonly Purchase[]): Amounts {
  const amounts = new Map<string, number[]>();
  for (const { categoryId, amount } of list) {
    amounts.set(categoryId, [...(amounts.get(categoryId) ?? []), amount]);
  }
  return amounts;
}
