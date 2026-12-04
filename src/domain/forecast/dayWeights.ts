import { FORECAST } from './FORECAST';
import type { SpendingWeek } from './SpendingWeek';

const HALF = 0.5;

export function dayWeights(weeks: readonly SpendingWeek[]): Map<string, number> {
  return new Map(
    weeks.flatMap((week) => {
      const weight = HALF ** (week.age / FORECAST.halfLifeWeeks);
      return week.days.map((day) => [day, weight] as const);
    }),
  );
}
