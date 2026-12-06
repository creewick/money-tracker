import { monthOf } from '../../domain/dates/monthOf';
import type { MonthlyOutlay } from '../../domain/savings/MonthlyOutlay';
import { usualOutlay } from '../../domain/savings/usualOutlay';
import { budgetCardOperations } from '../../domain/summary/budgetCardOperations';
import type { SavingsInput } from './SavingsInput';

export function usualOutlayOf({ ledger, categories, today }: SavingsInput): MonthlyOutlay | null {
  return usualOutlay(budgetCardOperations(ledger), categories, monthOf(today));
}
