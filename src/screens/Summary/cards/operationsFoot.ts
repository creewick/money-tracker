import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import { lastStatementDate } from '../../../domain/summary/lastStatementDate';
import { operationsVerdict } from '../../../domain/summary/operationsVerdict';
import type { SummaryInput } from './SummaryInput';

export function operationsFoot({ ledger, categories, today }: SummaryInput): string {
  const operations = budgetCardOperations(ledger);
  return operationsVerdict({
    operations,
    categories,
    today,
    lastStatement: lastStatementDate(ledger),
  });
}
