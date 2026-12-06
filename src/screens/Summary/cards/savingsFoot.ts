import { monthOf } from '../../../domain/dates/monthOf';
import { coverageFoot } from '../../../domain/savings/coverageFoot';
import { savingsCoverage } from '../../../domain/savings/savingsCoverage';
import { usualOutlay } from '../../../domain/savings/usualOutlay';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import type { SummaryInput } from './SummaryInput';

export function savingsFoot(input: SummaryInput, saved: number): string | undefined {
  const { ledger, categories, today } = input;
  const outlay = usualOutlay(budgetCardOperations(ledger), categories, monthOf(today));
  return coverageFoot(savingsCoverage(saved, outlay)) ?? undefined;
}
