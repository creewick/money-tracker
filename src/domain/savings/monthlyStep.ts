import { SAVINGS_FORECAST } from './SAVINGS_FORECAST';

export function monthlyStep(history: readonly (number | null)[]): number {
  const known = history
    .filter((value) => value !== null)
    .slice(-(SAVINGS_FORECAST.trendMonths + 1));
  const first = known[0];
  const last = known.at(-1);
  if (first === undefined || last === undefined || known.length < 2) return 0;
  return (last - first) / (known.length - 1);
}
