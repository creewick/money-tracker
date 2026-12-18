import type { Period } from '../../../domain/period/Period';
import type { PeriodFacts } from '../../../domain/overview/PeriodFacts';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import type { SummaryInput } from '../cards/SummaryInput';
import { comparisonOf } from './comparisonOf';
import { periodExpenseRows } from './periodExpenseRows';
import { periodTop } from './periodTop';
import { periodTotals } from './periodTotals';

export function periodFactsOf({ ledger, categories }: SummaryInput, period: Period): PeriodFacts {
  const source = { operations: budgetCardOperations(ledger), categories };
  const rows = periodExpenseRows(source, period);
  const [totals, top] = [periodTotals(source, period), periodTop(rows, categories)];
  return { totals, top, ...comparisonOf(source, period, rows) };
}
