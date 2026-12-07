import { NBSP } from '../format/NBSP';
import { coverageDuration } from '../savings/coverageDuration';
import { formatMonthsCount } from '../savings/formatMonthsCount';

const MONTHS_IN_YEAR = 12;

export function durationText(months: number): string {
  if (months < MONTHS_IN_YEAR) return formatMonthsCount(months);
  const { value, unit } = coverageDuration(months);
  return `${value}${NBSP}${unit}`;
}
