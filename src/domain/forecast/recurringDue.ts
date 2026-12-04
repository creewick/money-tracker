import type { DateSpan } from '../analytics/DateSpan';
import { monthsBetween } from '../ledger/monthsBetween';
import { dayInMonth } from './dayInMonth';
import type { ExpectedPayment } from './ExpectedPayment';
import type { RecurringPayment } from './RecurringPayment';

type Payment = RecurringPayment;

export function recurringDue(payment: Payment, span: DateSpan, after: string): ExpectedPayment[] {
  const due = monthsBetween(span.from, span.to).flatMap((month) => dueInMonth(payment, month));
  return due.filter(({ date }) => date >= span.from && date <= span.to && date > after);
}

function dueInMonth(payment: Payment, month: string): ExpectedPayment[] {
  const left = payment.occurrences.filter((o) => !o.paid.has(month));
  const { categoryId } = payment;
  return left.map(({ day, amount }) => ({ date: dayInMonth(month, day), amount, categoryId }));
}
