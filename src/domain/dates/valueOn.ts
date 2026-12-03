import type { DatedValue } from './DatedValue';

export function valueOn(series: readonly DatedValue[], date: string): number | null {
  return series.findLast((point) => point.date <= date)?.value ?? null;
}
