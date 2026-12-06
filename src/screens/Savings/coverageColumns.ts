import type { CoverageInMonths } from '../../domain/savings/CoverageInMonths';
import { formatMonthsValue } from '../../domain/savings/formatMonthsValue';
import type { ColumnItem } from '../../ui/Columns/ColumnItem';

const UNIT = 'мес.';

export function coverageColumns({ all, needs }: CoverageInMonths): ColumnItem[] {
  const items = [
    { key: 'all', label: 'Обычные траты', months: all, tint: { color: 'var(--r-want)' } },
    { key: 'needs', label: 'Только на нужды', months: needs, tint: { color: 'var(--r-need)' } },
  ];
  return items.flatMap(({ months, ...item }) =>
    months === null ? [] : [{ ...item, value: formatMonthsValue(months), unit: UNIT }],
  );
}
