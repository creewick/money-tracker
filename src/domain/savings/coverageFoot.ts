import { NBSP } from '../format/NBSP';
import { formatMonthsCount } from './formatMonthsCount';
import { formatMonthsValue } from './formatMonthsValue';
import type { CoverageInMonths } from './CoverageInMonths';

const PREFIX = `Хватит на${NBSP}`;

export function coverageFoot({ all, needs }: CoverageInMonths): string | null {
  const longest = needs ?? all;
  if (longest === null) return null;
  if (all === null || all === longest) return `${PREFIX}${formatMonthsCount(longest)}`;
  return `${PREFIX}${formatMonthsValue(all)}${NBSP}– ${formatMonthsCount(longest)}`;
}
