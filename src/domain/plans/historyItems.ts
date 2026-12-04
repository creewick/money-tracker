import type { DateSpan } from '../analytics/DateSpan';
import { occurrenceIndexOn } from '../forecast/occurrenceIndexOn';
import type { RecurringPayment } from '../forecast/RecurringPayment';
import { recurringDue } from '../forecast/recurringDue';
import type { ScheduleItem } from './ScheduleItem';

type Payment = RecurringPayment;

/** Ожидаемые платежи, найденные по истории, как строки расписания. */
export function historyItems(payment: Payment, span: DateSpan, last: string): ScheduleItem[] {
  const { merchantKey, name } = payment;
  const base = { source: 'history', merchantKey, name, payment } as const;
  const due = recurringDue(payment, span, last);
  return due.map((item) => ({ ...item, ...base, varies: variesOn(payment, item.date) }));
}

function variesOn(payment: Payment, date: string): boolean {
  return payment.occurrences[occurrenceIndexOn(payment, date)]?.varies ?? true;
}
