import type { DateSpan } from '../analytics/DateSpan';
import type { EverydayParts } from './EverydayParts';
import { FORECAST } from './FORECAST';
import type { ForecastOperation } from './ForecastOperation';
import type { RecurringPayment } from './RecurringPayment';

type Operations = readonly ForecastOperation[];
type Recurring = readonly RecurringPayment[];

type Parts = EverydayParts;

export function splitEverydayParts(ops: Operations, span: DateSpan, recurring: Recurring): Parts {
  const regular = new Set(recurring.flatMap((payment) => payment.operations));
  const inSpan = ops.filter((o) => o.date >= span.from && o.date <= span.to);
  const rest = inSpan.filter((o) => !regular.has(o));
  const expenses = rest.filter((o) => o.kind === 'expense');
  const income = rest.filter((o) => o.kind === 'income');
  return { income, big: expenses.filter(isBig), small: expenses.filter((o) => !isBig(o)) };
}

function isBig(operation: ForecastOperation): boolean {
  return -operation.amount >= FORECAST.bigPurchase;
}
