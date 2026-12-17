import { addDays } from '../dates/addDays';
import { TRENDS } from './TRENDS';
import type { WeekdayContext } from './WeekdayContext';

export function weekdaySamples(date: string, { daily, first, skipped }: WeekdayContext): number[] {
  const weeks = Array.from({ length: TRENDS.weekdayWeeks }, (_, i) => i + 1);
  const dates = weeks.map((week) => addDays(date, -week * TRENDS.weekdayDays));
  return dates.filter((day) => day >= first && !skipped.has(day)).map((day) => daily.get(day) ?? 0);
}
