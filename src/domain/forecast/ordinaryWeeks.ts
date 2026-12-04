import { FORECAST } from './FORECAST';
import { median } from './median';
import type { SpendingWeek } from './SpendingWeek';

type Spend = ReadonlyMap<string, number>;

export function ordinaryWeeks(weeks: readonly SpendingWeek[], spend: Spend): SpendingWeek[] {
  if (weeks.length < FORECAST.minWeeksToTrim) return [...weeks];
  const perDay = (week: SpendingWeek): number => weekSum(week, spend) / week.days.length;
  const usual = median(weeks.map(perDay));
  return weeks.filter((week) => perDay(week) <= usual * FORECAST.outlierWeek);
}

function weekSum(week: SpendingWeek, spend: Spend): number {
  return week.days.reduce((sum, day) => sum + (spend.get(day) ?? 0), 0);
}
