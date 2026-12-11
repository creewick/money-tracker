import type { FoodLine } from '../../domain/food/FoodLine';
import { FOOD_PALETTE } from '../../domain/food/FOOD_PALETTE';
import type { FoodSums } from '../../domain/food/FoodSums';
import { linesTotal } from '../../domain/food/linesTotal';
import { formatAmount } from '../../domain/format/formatAmount';
import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import type { ColumnItem } from '../../ui/Columns/ColumnItem';
import { paletteStyle } from '../../ui/paletteStyle';

type Column = { key: string; label: string; lines: readonly FoodLine[]; tint: PaletteColorId };

function column({ key, label, lines, tint }: Column): ColumnItem {
  const value = formatAmount(linesTotal(lines));
  return { key, label, value, unit: '₸', tint: paletteStyle(tint) };
}

export function foodColumns({ home, out }: FoodSums): ColumnItem[] {
  return [
    column({ key: 'home', label: 'Дома', lines: home, tint: FOOD_PALETTE.home }),
    column({ key: 'out', label: 'Вне дома', lines: out, tint: FOOD_PALETTE.out }),
  ];
}
