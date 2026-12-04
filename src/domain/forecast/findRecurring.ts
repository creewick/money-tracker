import type { DateSpan } from '../analytics/DateSpan';
import { monthsBetween } from '../ledger/monthsBetween';
import { detectRecurringPayment } from './detectRecurringPayment';
import type { ForecastOperation } from './ForecastOperation';
import { groupBy } from './groupBy';
import type { RecurringPayment } from './RecurringPayment';

type Operations = readonly ForecastOperation[];
type Months = readonly string[];

export function findRecurring(ops: Operations, span: DateSpan, full: Months): RecurringPayment[] {
  if (full.length < 2) return [];
  const inSpan = ops.filter((o) => o.date >= span.from && o.date <= span.to);
  const months = { all: monthsBetween(span.from, span.to), full };
  const lists = [...groupBy(inSpan, (o) => `${o.merchantKey}|${o.kind}`).values()];
  return lists.map((list) => detectRecurringPayment(list, months)).filter((p) => p !== null);
}
