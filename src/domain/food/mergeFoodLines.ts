import type { FoodLine } from './FoodLine';

export function mergeFoodLines(parts: readonly (readonly FoodLine[])[]): FoodLine[] {
  const totals = new Map<string, number>();
  for (const { categoryId, amount } of parts.flat())
    totals.set(categoryId, (totals.get(categoryId) ?? 0) + amount);
  return [...totals].map(([categoryId, amount]) => ({ categoryId, amount }));
}
