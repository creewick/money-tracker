import { formatAmount } from '../../../domain/format/formatAmount';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import type { ColumnItem } from '../../../ui/Columns/ColumnItem';

export function totalsColumns({ income, expenses }: MonthTotals): ColumnItem[] {
  return [
    moneyColumn('income', 'Доходы', income, 'var(--green)'),
    moneyColumn('expenses', 'Расходы', expenses, 'var(--blue)'),
  ];
}

type Column = [key: string, label: string, amount: number, dot: string];

function moneyColumn(...[key, label, amount, dot]: Column): ColumnItem {
  return { key, label, value: formatAmount(amount), unit: '₸', dot };
}
