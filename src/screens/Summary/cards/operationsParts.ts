import { findOperationsState } from '../../../domain/summary/findOperationsState';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import { lastStatementDate } from '../../../domain/summary/lastStatementDate';
import type { OperationsState } from '../../../domain/summary/OperationsState';
import type { StatementOperation } from '../../../domain/statement/StatementOperation';
import type { SummaryInput } from './SummaryInput';

type Parts = { state: OperationsState; operations: readonly StatementOperation[] };

export function operationsParts({ ledger, categories, today }: SummaryInput): Parts {
  const operations = budgetCardOperations(ledger);
  const lastStatement = lastStatementDate(ledger);
  const state = findOperationsState({ operations, categories, today, lastStatement });
  return { state, operations };
}
