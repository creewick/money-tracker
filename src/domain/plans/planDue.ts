import type { DateSpan } from '../analytics/DateSpan';
import type { ExpectedPayment } from '../forecast/ExpectedPayment';
import { planOccurrences } from './planOccurrences';
import type { ScheduledPlan } from './ScheduledPlan';

export function planDue(
  scheduled: ScheduledPlan,
  span: DateSpan,
  after: string,
): ExpectedPayment[] {
  const { plan, amount, payments } = scheduled;
  return planOccurrences(plan, span)
    .filter((date) => date > after && !payments.has(date))
    .map((date) => ({ date, amount, categoryId: plan.categoryId }));
}
