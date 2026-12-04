import type { FlowKind } from './FlowKind';
import type { ForecastOperation } from './ForecastOperation';
import type { RecurringOccurrence } from './RecurringOccurrence';

export type RecurringPayment = {
  merchantKey: string;
  name: string;
  categoryId: string;
  kind: FlowKind;
  occurrences: readonly RecurringOccurrence[];
  operations: readonly ForecastOperation[];
};
