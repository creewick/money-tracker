import { formatAmount } from '../../format/formatAmount';
import { formatMonthName } from '../../format/formatMonthName';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import type { Situation } from '../Situation';
import { total } from '../total';

const RULES = { startDays: 3, endDays: 3, halfFrom: 14, halfTo: 16 };

function monthStart({ day, month, upcoming, projected, usualMonth }: Facts): Match | null {
  if (day > RULES.startDays) return null;
  const planned = total(upcoming.filter((item) => item.amount < 0));
  const values: Record<string, string> = { месяц: formatMonthName(month) };
  if (planned !== 0) values['платежи'] = formatAmount(Math.abs(planned));
  if (projected !== null && projected.income > 0) values['доходы'] = formatAmount(projected.income);
  if (usualMonth !== null) values['обычно'] = formatAmount(usualMonth);
  return { values };
}

function monthEnd({ day, daysInMonth, spent, projected }: Facts): Match | null {
  const left = daysInMonth - day;
  if (left >= RULES.endDays || left === 0 || projected === null) return null;
  const rest = projected.income - projected.expenses;
  const values = { дней: String(left), сумма: formatAmount(spent) };
  return { values: rest < 0 ? values : { ...values, остаток: formatAmount(rest) } };
}

function halfMonth({ day, spent, income, usualMonth }: Facts): Match | null {
  if (day < RULES.halfFrom || day > RULES.halfTo || spent === 0) return null;
  const values = { сумма: formatAmount(spent), доходы: formatAmount(income) };
  return {
    values: usualMonth === null ? values : { ...values, обычно: formatAmount(usualMonth) },
  };
}

export const calendarSituations: readonly Situation[] = [
  { id: 'month-start', weight: 50, find: monthStart },
  { id: 'month-end', weight: 50, needsFresh: true, find: monthEnd },
  { id: 'half-month', weight: 38, needsFresh: true, find: halfMonth },
];
