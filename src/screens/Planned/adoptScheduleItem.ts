import type { RecurringPayment } from '../../domain/forecast/RecurringPayment';
import { adoptRecurring } from '../../domain/plans/adoptRecurring';
import { newPlanId } from '../../state/newPlanId';
import { updatePlans } from '../../state/updatePlans';

type Source = { payment: RecurringPayment; date: string; last: string };

/** Превращает найденный по истории платёж в планы; возвращает id плана на дату `date`. */
export function adoptScheduleItem(source: Source): string {
  const ids = source.payment.occurrences.map(() => newPlanId());
  const { plans, openId } = adoptRecurring(source, ids);
  updatePlans((current) => [...current, ...plans]);
  return openId;
}
