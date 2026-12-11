import { SAVINGS_FORECAST } from './SAVINGS_FORECAST';

function recentSteps(history: readonly (number | null)[]): number[] {
  const known = history.filter((value) => value !== null);
  return known.slice(-(SAVINGS_FORECAST.trendMonths + 1)).flatMap((value, index, all) => {
    const before = all[index - 1];
    return before === undefined ? [] : [value - before];
  });
}

export function forecastSavings(history: readonly (number | null)[], ahead: number): number[] {
  const last = history.findLast((value) => value !== null) ?? null;
  if (last === null) return [];
  const steps = recentSteps(history);
  const step = steps.length === 0 ? 0 : steps.reduce((sum, item) => sum + item, 0) / steps.length;
  return Array.from({ length: ahead }, (_, index) => last + step * (index + 1));
}
