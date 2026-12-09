import type { Trend } from '../../domain/trends/Trend';

const DAY_DIGITS = 2;

export function trendDate({ month, cutDay }: Trend): string {
  return `${month}-${String(cutDay).padStart(DAY_DIGITS, '0')}`;
}
