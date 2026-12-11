import type { FoodFigures } from '../../../domain/food/FoodFigures';
import { FOOD_PALETTE } from '../../../domain/food/FOOD_PALETTE';
import type { FoodLine } from '../../../domain/food/FoodLine';
import { linesTotal } from '../../../domain/food/linesTotal';
import { formatAmount } from '../../../domain/format/formatAmount';
import type { PaletteColorId } from '../../../domain/palette/PaletteColorId';
import { paletteCss } from '../../../ui/paletteCss';
import { StatBody } from '../../IncomeExpense/StatBody';
import type { StatCellData } from '../../IncomeExpense/StatCellData';
import styles from './IncomeExpenseCells.module.css';

const PERCENT = 100;

type Side = { label: string; lines: readonly FoodLine[]; color: PaletteColorId };

function cellOf({ label, lines, color }: Side, total: number): StatCellData {
  const sum = linesTotal(lines);
  const sub = total === 0 ? '' : `${String(Math.round((sum / total) * PERCENT))}%`;
  return { label, color: paletteCss(color), kind: null, value: formatAmount(sum), sub };
}

function sidesOf(food: FoodFigures): Side[] {
  return [
    { label: 'Дома', lines: food.home, color: FOOD_PALETTE.home },
    { label: 'Вне дома', lines: food.out, color: FOOD_PALETTE.out },
  ];
}

export function FoodCells({ food }: { food: FoodFigures }): React.JSX.Element {
  const cells = sidesOf(food).map((side) => (
    <div key={side.label} className={styles.cell}>
      <StatBody data={cellOf(side, food.total)} chevron={false} />
    </div>
  ));
  return <div className={styles.cells}>{cells}</div>;
}
