import { extremeMonths } from '../../domain/year/extremeMonths';
import { formatMonthName } from '../../domain/format/formatMonthName';
import { yearMonths } from '../../domain/year/yearMonths';
import type { MonthlyLook } from './MonthlyLook';
import type { YearFigures } from './YearFigures';

export function monthlyFoot(
  { year, months }: YearFigures,
  { pick, topWord }: MonthlyLook,
): string | undefined {
  const found = extremeMonths(months.map(pick));
  if (found === null) return undefined;
  const name = formatMonthName(yearMonths(year)[found.top] ?? '').toLowerCase();
  return `${topWord} — ${name}`;
}
