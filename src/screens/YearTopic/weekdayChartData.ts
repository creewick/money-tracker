import type { BarChartData } from '../../charts/BarChartData';
import { WEEKDAY_LETTERS } from '../../domain/year/WEEKDAY_LETTERS';

export function weekdayChartData(values: readonly number[], selected: number | null): BarChartData {
  const marks = WEEKDAY_LETTERS.map((text) => ({ text, centered: true }));
  return { values, marks, wideBars: true, selected };
}
