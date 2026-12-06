import type { BalanceForecast } from '../balance/BalanceForecast';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthOf } from '../dates/monthOf';
import { forecastCategories } from '../forecast/forecastCategories';
import type { MonthData } from './MonthData';

export function buildMonthData(forecast: BalanceForecast, month: string, today: string): MonthData {
  const { operations, model, kinds, timeline } = forecast;
  const span = { from: `${month}-01`, to: lastDayOfMonth(month) };
  const categories = forecastCategories({ operations, model, span, last: timeline.last, kinds });
  const current = month === monthOf(today);
  const has = current || operations.some((operation) => monthOf(operation.date) === month);
  return { month, has, past: month < monthOf(today), categories };
}
