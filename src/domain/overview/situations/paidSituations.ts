import { formatAmount } from '../../format/formatAmount';
import { formatMonthName } from '../../format/formatMonthName';
import { monthSchedule } from '../../plans/monthSchedule';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import type { Situation } from '../Situation';
import { total } from '../total';

const RULES = { count: 3 };

function allPaid({ forecast, today, month, upcoming }: Facts): Match | null {
  if (forecast === null || upcoming.some((item) => item.amount < 0)) return null;
  const schedule = { model: forecast.model, last: forecast.timeline.last, today };
  const paid = monthSchedule(schedule, month).filter(
    (item) => item.source === 'plan' && item.payment !== null && item.amount < 0,
  );
  if (paid.length < RULES.count) return null;
  const values = { месяц: formatMonthName(month), число: String(paid.length) };
  return { values: { ...values, сумма: formatAmount(-total(paid)) } };
}

export const paidSituations: readonly Situation[] = [
  { id: 'all-paid', weight: 45, needsFresh: true, find: allPaid },
];
