import { monthBarTotal } from '../domain/monthly/monthBarTotal';
import type { BarChartData } from './BarChartData';
import type { MonthBarChartData } from './MonthBarChartData';

export function interactionData({ bars, marks, selected }: MonthBarChartData): BarChartData {
  const values = bars.map((bar) => (bar === null ? 0 : Math.abs(monthBarTotal(bar))));
  return { values, marks, wideBars: true, selected };
}
