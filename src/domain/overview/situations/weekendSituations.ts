import { addDays } from '../../dates/addDays';
import { weekdayIndex } from '../../dates/weekdayIndex';
import { formatAmount } from '../../format/formatAmount';
import { between } from '../between';
import type { Facts } from '../Facts';
import { groupSpends } from '../groupSpends';
import type { Match } from '../Match';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';
import { total } from '../total';

const RULES = { monday: 0, share: 35, weekDays: 7, weekendDays: 2 };

function weekendOf({ spends, today }: Facts) {
  const sunday = addDays(today, -1);
  const week = between(spends, addDays(today, -RULES.weekDays), sunday);
  return { week, days: between(week, addDays(today, -RULES.weekendDays), sunday) };
}

function weekend(facts: Facts): Match | null {
  if (weekdayIndex(facts.today) !== RULES.monday) return null;
  const { week, days } = weekendOf(facts);
  const percent = percentOf(total(days), total(week));
  const category = groupSpends(days, (s) => s.category)[0]?.name;
  if (percent < RULES.share || category === undefined) return null;
  const values = { сумма: formatAmount(total(days)), процент: String(percent) };
  return { values: { ...values, категория: category } };
}

export const weekendSituations: readonly Situation[] = [
  { id: 'weekend', weight: 33, needsFresh: true, find: weekend },
];
