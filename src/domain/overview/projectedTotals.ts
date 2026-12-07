import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthOf } from '../dates/monthOf';
import { forecastCategories } from '../forecast/forecastCategories';
import type { MonthTotals } from '../summary/MonthTotals';
import { projectMonthTotals } from '../summary/projectMonthTotals';
import type { OverviewInput } from './OverviewInput';

export function projectedTotals(
  { forecast, today }: OverviewInput,
  current: MonthTotals,
): MonthTotals | null {
  if (forecast === null) return null;
  const span = { from: `${monthOf(today)}-01`, to: lastDayOfMonth(monthOf(today)) };
  const { operations, model, kinds, timeline } = forecast;
  const lists = forecastCategories({ operations, model, span, last: timeline.last, kinds });
  return projectMonthTotals(lists, current);
}
