import type { Category } from '../../../domain/categories/Category';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { CategoryRowAt } from './CategoryRowAt';
import { cx } from '../../../ui/cx';
import styles from './OperationsFoot.module.css';

type Props = {
  rows: readonly CategoryAmount[];
  categories: readonly Category[];
  count: number;
  from?: number;
};

export function CategoryRows({ rows, categories, count, from = 0 }: Props): React.JSX.Element {
  const items = rows
    .slice(from, from + count)
    .map((item) => <CategoryRowAt key={item.categoryId} {...{ item, rows, categories }} />);
  return <div className={cx(styles.lines, styles.table)}>{items}</div>;
}
