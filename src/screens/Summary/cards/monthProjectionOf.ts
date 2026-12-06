import { monthOf } from '../../../domain/dates/monthOf';
import { lastDayOfMonth } from '../../../domain/dates/lastDayOfMonth';
import { forecastCategories } from '../../../domain/forecast/forecastCategories';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import { projectMonthTotals } from '../../../domain/summary/projectMonthTotals';
import type { SummaryInput } from './SummaryInput';

export function monthProjectionOf(input: SummaryInput, current: MonthTotals): MonthTotals | null {
  const { forecast, today } = input;
  if (forecast === null) return null;
  const month = monthOf(today);
  const span = { from: `${month}-01`, to: lastDayOfMonth(month) };
  const { operations, model, kinds, timeline } = forecast;
  const lists = forecastCategories({ operations, model, span, last: timeline.last, kinds });
  return projectMonthTotals(lists, current);
}
