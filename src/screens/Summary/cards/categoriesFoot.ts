import { categoryVerdict } from '../../../domain/analytics/categoryVerdict';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import type { SummaryInput } from './SummaryInput';

export function categoriesFoot({ ledger, categories, today }: SummaryInput): string {
  return categoryVerdict({ operations: budgetCardOperations(ledger), categories, today });
}
