import type { FoodSums } from './FoodSums';

export function foodCategoryAmount({ home, out }: FoodSums, categoryId: string): number {
  const line = [...home, ...out].find((candidate) => candidate.categoryId === categoryId);
  return line?.amount ?? 0;
}
