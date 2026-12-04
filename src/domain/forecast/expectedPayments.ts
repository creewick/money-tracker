import type { DateSpan } from '../analytics/DateSpan';
import { planDue } from '../plans/planDue';
import type { ExpectedPayment } from './ExpectedPayment';
import type { ForecastModel } from './ForecastModel';
import { recurringDue } from './recurringDue';

export function expectedPayments(
  model: ForecastModel,
  span: DateSpan,
  after: string,
): ExpectedPayment[] {
  if (span.from > span.to) return [];
  const found = model.recurring.flatMap((payment) => recurringDue(payment, span, after));
  const planned = model.plans.flatMap((plan) => planDue(plan, span, after));
  return [...planned, ...found].sort((a, b) => a.date.localeCompare(b.date));
}
