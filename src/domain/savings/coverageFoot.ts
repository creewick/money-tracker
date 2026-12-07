import { NBSP } from '../format/NBSP';
import { formatMonthsCount } from './formatMonthsCount';
import type { CoverageInMonths } from './CoverageInMonths';

const PREFIX = `Хватит на${NBSP}`;

export function coverageFoot({ all }: CoverageInMonths): string | null {
  return all === null ? null : `${PREFIX}${formatMonthsCount(all)}`;
}
