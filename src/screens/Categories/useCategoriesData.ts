import { budgetCardOperations } from '../../domain/summary/budgetCardOperations';
import { operationMonths } from '../../domain/summary/operationMonths';
import { useSummaryInput } from '../Summary/useSummaryInput';
import type { CategoriesData } from './CategoriesData';

export function useCategoriesData(): CategoriesData | null {
  const input = useSummaryInput();
  if (input === null) return null;
  const operations = budgetCardOperations(input.ledger);
  const { categories, today } = input;
  return { operations, categories, today, months: operationMonths(operations, today) };
}
