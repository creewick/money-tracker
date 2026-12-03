import { formatMoney } from '../../../domain/format/formatMoney';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import type { ColumnItem } from '../../../ui/Columns/ColumnItem';

export function totalsColumns({ income, expenses }: MonthTotals): ColumnItem[] {
  return [
    { key: 'income', label: 'Доходы', value: formatMoney(income), dot: 'var(--green)' },
    { key: 'expenses', label: 'Расходы', value: formatMoney(expenses), dot: 'var(--blue)' },
  ];
}
