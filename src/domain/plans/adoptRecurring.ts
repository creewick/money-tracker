import { monthOf } from '../dates/monthOf';
import { dayInMonth } from '../forecast/dayInMonth';
import type { RecurringPayment } from '../forecast/RecurringPayment';
import type { Plan } from './Plan';
import { plansFromRecurring } from './plansFromRecurring';

type Adopted = { plans: Plan[]; openId: string };
type Source = { payment: RecurringPayment; date: string; last: string };

/** Планы из найденного по истории платежа и id того, что соответствует дате `date`. */
export function adoptRecurring({ payment, date, last }: Source, ids: readonly string[]): Adopted {
  const plans = plansFromRecurring({ payment, name: payment.name, last }, ids);
  const index = payment.occurrences.findIndex((o) => dayInMonth(monthOf(date), o.day) === date);
  return { plans, openId: plans[Math.max(0, index)]?.id ?? '' };
}
