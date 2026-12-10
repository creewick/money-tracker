import { addDays } from '../../dates/addDays';
import { formatAmount } from '../../format/formatAmount';
import { between } from '../between';
import type { Facts } from '../Facts';
import { groupSpends } from '../groupSpends';
import type { Match } from '../Match';
import { deviationWords } from '../deviationWords';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';
import { strengthOf } from '../strengthOf';
import { total } from '../total';
import type { Values } from '../Values';

const RULES = { low: 25, high: 30, weekDays: 7, monthDays: 30.4 };

function weekOf({ spends, last, usualMonth }: Facts) {
  const week = between(spends, addDays(last, 1 - RULES.weekDays), last);
  const usual = ((usualMonth ?? 0) / RULES.monthDays) * RULES.weekDays;
  return { week, sum: total(week), usual };
}

function weekValues(facts: Facts, category: string): Values {
  const { sum, usual } = weekOf(facts);
  const signed = percentOf(sum - usual, usual);
  const base = { сумма: formatAmount(sum), обычно: formatAmount(usual), категория: category };
  return { ...base, процент: String(Math.abs(signed)), отличие: deviationWords(signed) };
}

function weekMatch(facts: Facts, direction: number, threshold: number): Match | null {
  const { week, sum, usual } = weekOf(facts);
  const percent = percentOf(sum - usual, usual) * direction;
  const category = groupSpends(week, (s) => s.category)[0]?.name;
  if (usual <= 0 || percent < threshold || category === undefined) return null;
  const values = { ...weekValues(facts, category), разница: formatAmount(Math.abs(sum - usual)) };
  return { values, strength: strengthOf(percent, threshold) };
}

export const weekSituations: readonly Situation[] = [
  { id: 'week-low', weight: 46, needsFresh: true, find: (f) => weekMatch(f, -1, RULES.low) },
  { id: 'week-high', weight: 54, needsFresh: true, find: (f) => weekMatch(f, 1, RULES.high) },
];
