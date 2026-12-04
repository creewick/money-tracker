import { monthOf } from '../dates/monthOf';
import { dayInMonth } from '../forecast/dayInMonth';
import type { RecurringPayment } from '../forecast/RecurringPayment';
import type { Plan } from './Plan';
import { PLAN_DEFAULTS } from './PLAN_DEFAULTS';

type Source = { payment: RecurringPayment; name: string; last: string };

export function plansFromRecurring(source: Source, ids: readonly string[]): Plan[] {
  const { payment, name, last } = source;
  const { merchantKey, categoryId } = payment;
  return payment.occurrences.map(({ day, amount, varies }, index) => {
    const id = ids[index] ?? `${merchantKey}-${String(index)}`;
    const date = dayInMonth(monthOf(last), day);
    return { ...PLAN_DEFAULTS, id, name, amount, categoryId, date, merchantKey, averaged: varies };
  });
}
