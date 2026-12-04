import { FORECAST } from './FORECAST';

export function isSteadySeries(paid: ReadonlySet<string>, full: readonly string[]): boolean {
  const hits = full.filter((month) => paid.has(month)).length;
  const missing = full.length >= FORECAST.manyPoints ? 1 : 0;
  const steady = full.length >= 2 && hits >= Math.max(2, full.length - missing);
  return steady || trailingRun(paid, full) >= FORECAST.newSeriesMonths;
}

function trailingRun(paid: ReadonlySet<string>, full: readonly string[]): number {
  const gap = [...full].reverse().findIndex((month) => !paid.has(month));
  return gap === -1 ? full.length : gap;
}
