import type { Category } from '../../../domain/categories/Category';
import type { FoodFigures } from '../../../domain/food/FoodFigures';
import { categoryLookup } from '../../../ui/categoryLookup';
import { cx } from '../../../ui/cx';
import { CategoryRow } from './CategoryRow';
import { foodBreakdownLines } from './foodBreakdownLines';
import { sharePercent } from './sharePercent';
import styles from './OperationsFoot.module.css';

const BREAKDOWN_ROWS = 3;

type Props = { food: FoodFigures; categories: readonly Category[] };

export function FoodBreakdown({ food, categories }: Props): React.JSX.Element {
  const lines = foodBreakdownLines(food);
  const find = categoryLookup(categories);
  const rows = lines.slice(0, BREAKDOWN_ROWS).map((line) => {
    const row = { category: find(line.categoryId), amount: line.amount };
    return <CategoryRow key={line.categoryId} {...row} percent={sharePercent(line, lines)} />;
  });
  return <div className={cx(styles.lines, styles.table)}>{rows}</div>;
}
