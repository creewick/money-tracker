import type { ForecastOperation } from './ForecastOperation';
import type { RecurringOccurrence } from './RecurringOccurrence';

export type RecurringSeries = { occurrence: RecurringOccurrence; operations: ForecastOperation[] };
