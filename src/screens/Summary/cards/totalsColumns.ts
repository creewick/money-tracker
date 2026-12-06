import { formatSignedAmount } from '../../../domain/format/formatSignedAmount';
import type { PaletteColorId } from '../../../domain/palette/PaletteColorId';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import type { ColumnItem } from '../../../ui/Columns/ColumnItem';
import { paletteStyle } from '../../../ui/paletteStyle';

export function totalsColumns({ income, expenses }: MonthTotals): ColumnItem[] {
  return [
    moneyColumn('income', 'Доходы', income, 'green'),
    moneyColumn('expenses', 'Расходы', -expenses, 'blue'),
  ];
}

type Column = [key: string, label: string, amount: number, color: PaletteColorId];

function moneyColumn(...[key, label, amount, color]: Column): ColumnItem {
  const tint = paletteStyle(color);
  return { key, label, value: formatSignedAmount(amount), unit: '₸', tint };
}
