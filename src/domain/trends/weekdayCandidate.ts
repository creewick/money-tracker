import { isWeekdayShift } from './isWeekdayShift';
import { makeTrend } from './makeTrend';
import { mean } from './mean';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import { weekdayHead } from './weekdayHead';
import { weekdaySamples } from './weekdaySamples';
import type { WeekdayContext } from './WeekdayContext';

export function weekdayCandidate(date: string, ctx: WeekdayContext): Trend | null {
  const samples = weekdaySamples(date, ctx);
  const [current, usual] = [ctx.daily.get(date) ?? 0, mean(samples)];
  if (samples.length < TRENDS.weekdayMinSamples || !isWeekdayShift(current, usual)) return null;
  const figures = { values: [...samples, current], current, usual };
  return makeTrend(weekdayHead(date), { ...figures, impact: Math.abs(current - usual) });
}
