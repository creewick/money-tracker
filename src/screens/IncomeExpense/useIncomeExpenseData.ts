import { budgetCardOperations } from '../../domain/summary/budgetCardOperations';
import { operationMonths } from '../../domain/summary/operationMonths';
import { useSummaryInput } from '../Summary/useSummaryInput';
import type { IncomeExpenseData } from './IncomeExpenseData';

export function useIncomeExpenseData(): IncomeExpenseData | null {
  const input = useSummaryInput();
  if (input === null || input.ledger.accounts.length === 0) return null;
  const operations = budgetCardOperations(input.ledger);
  return { input, operations, months: operationMonths(operations, input.today) };
}
