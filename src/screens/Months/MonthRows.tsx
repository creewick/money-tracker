import type { Category } from '../../domain/categories/Category';
import type { CategoryMonthRow } from '../../domain/monthly/CategoryMonthRow';
import { MonthCategoryRow } from './MonthCategoryRow';
import styles from './Months.module.css';

type Props = {
  rows: readonly CategoryMonthRow[];
  categoryOf: (id: string) => Category | undefined;
  look: { focus: number; color: string };
  onOpen: (category: Category) => void;
};

export function MonthRows({ rows, categoryOf, look, onOpen }: Props): React.JSX.Element {
  const items = rows.map((row) => {
    const category = categoryOf(row.categoryId);
    if (category === undefined) return null;
    return <MonthCategoryRow key={row.categoryId} {...{ row, category, look, onOpen }} />;
  });
  return <div className={styles.group}>{items}</div>;
}
