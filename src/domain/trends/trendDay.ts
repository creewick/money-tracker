import type { Trend } from './Trend';

const DAY_DIGITS = 2;

export function trendDay({ month, cutDay }: Trend): string {
  return `${month}-${String(cutDay).padStart(DAY_DIGITS, '0')}`;
}
