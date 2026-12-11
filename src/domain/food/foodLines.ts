import { roundMoney } from '../money/roundMoney';
import type { FoodLine } from './FoodLine';

export function foodLines(spent: ReadonlyMap<string, number>, ids: readonly string[]): FoodLine[] {
  return ids
    .map((categoryId) => ({ categoryId, amount: roundMoney(spent.get(categoryId) ?? 0) }))
    .filter((line) => line.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}
