import { monthOf } from '../dates/monthOf';
import { dayInMonth } from './dayInMonth';
import type { RecurringPayment } from './RecurringPayment';

/** Номер повтора платежа, который приходится на дату `date`, или -1. */
export function occurrenceIndexOn(payment: RecurringPayment, date: string): number {
  return payment.occurrences.findIndex((o) => dayInMonth(monthOf(date), o.day) === date);
}
