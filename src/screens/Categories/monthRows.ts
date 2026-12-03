import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { sumCategoryExpenses } from '../../domain/summary/sumCategoryExpenses';
import type { CategoriesData } from './CategoriesData';

export function monthRows(data: CategoriesData, month: string): CategoryAmount[] {
  return sumCategoryExpenses({ operations: data.operations, categories: data.categories, month });
}
