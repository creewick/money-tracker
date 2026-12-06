import type { StatementOperation } from '../../domain/statement/StatementOperation';
import type { SummaryInput } from '../Summary/cards/SummaryInput';

export type IncomeExpenseData = {
  input: SummaryInput;
  operations: readonly StatementOperation[];
  months: readonly string[];
};
