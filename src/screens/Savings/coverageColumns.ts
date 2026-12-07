import type { CoverageInMonths } from '../../domain/savings/CoverageInMonths';
import type { MonthlyOutlay } from '../../domain/savings/MonthlyOutlay';
import type { ColumnItem } from '../../ui/Columns/ColumnItem';
import { coveragePair } from './coveragePair';

export function coverageColumns(outlay: MonthlyOutlay, months: CoverageInMonths): ColumnItem[] {
  const all = { key: 'all', label: 'Обычные траты', tint: { color: 'var(--r-want)' } };
  const needs = { key: 'needs', label: 'Только на нужды', tint: { color: 'var(--r-need)' } };
  const left = coveragePair(all, outlay.all, months.all);
  const right = coveragePair(needs, outlay.needs, months.needs);
  return left.flatMap((item, row) => [item, ...right.slice(row, row + 1)]);
}
