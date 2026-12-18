import type { Period } from '../../domain/period/Period';
import { periodRibbon } from '../../domain/period/periodRibbon';
import { budgetCardOperations } from '../../domain/summary/budgetCardOperations';
import { operationMonths } from '../../domain/summary/operationMonths';
import type { SummaryInput } from './cards/SummaryInput';

export function ribbonOf({ ledger, today }: SummaryInput): Period[] {
  return periodRibbon(operationMonths(budgetCardOperations(ledger), today));
}
