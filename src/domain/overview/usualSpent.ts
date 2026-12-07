import { dateParts } from '../dates/dateParts';
import { monthOf } from '../dates/monthOf';
import { OVERVIEW_RULES } from './OVERVIEW_RULES';
import type { Spend } from './Spend';
import { total } from './total';

export function usualSpent(
  spends: readonly Spend[],
  months: readonly string[],
  upToDay: number,
): number | null {
  if (months.length < OVERVIEW_RULES.minUsualMonths || upToDay === 0) return null;
  const known = new Set(months);
  const counted = spends.filter((s) => known.has(monthOf(s.date)) && isByDay(s, upToDay));
  return total(counted) / months.length;
}

function isByDay({ date }: Spend, day: number): boolean {
  return dateParts(date).day <= day;
}
