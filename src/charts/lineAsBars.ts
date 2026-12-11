import type { MonthBar } from '../domain/monthly/MonthBar';
import type { MonthBarChartData } from './MonthBarChartData';
import type { MonthLineChartData } from './MonthLineChartData';

function barOf(value: number | null): MonthBar | null {
  return value === null ? null : { value: Math.max(0, value), rest: 0 };
}

export function lineAsBars(data: MonthLineChartData): MonthBarChartData {
  const { fact, forecast, marks, selected } = data;
  const bars = fact.map((value, index) => barOf(value ?? forecast[index] ?? null));
  return { bars, marks, color: '', selected };
}
