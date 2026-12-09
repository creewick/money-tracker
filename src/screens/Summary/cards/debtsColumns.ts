import type { DebtTotals } from '../../../domain/debts/DebtTotals';
import { formatAmount } from '../../../domain/format/formatAmount';
import type { PaletteColorId } from '../../../domain/palette/PaletteColorId';
import type { ColumnItem } from '../../../ui/Columns/ColumnItem';
import { paletteStyle } from '../../../ui/paletteStyle';

type Column = { key: string; label: string; amount: number; color: PaletteColorId };

function debtColumn({ key, label, amount, color }: Column): ColumnItem {
  return { key, label, value: formatAmount(amount), unit: '₸', tint: paletteStyle(color) };
}

export function debtsColumns({ youOwe, owedToYou }: DebtTotals): ColumnItem[] {
  return [
    debtColumn({ key: 'youOwe', label: 'Вы должны', amount: youOwe, color: 'red' }),
    debtColumn({ key: 'owedToYou', label: 'Вам должны', amount: owedToYou, color: 'green' }),
  ];
}
