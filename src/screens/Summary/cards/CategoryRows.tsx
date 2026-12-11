import type { Category } from '../../../domain/categories/Category';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { CategoryRowAt } from './CategoryRowAt';
import { cx } from '../../../ui/cx';
import styles from './OperationsFoot.module.css';

type Props = { rows: readonly CategoryAmount[]; categories: readonly Category[]; count: number };

export function CategoryRows({ rows, categories, count }: Props): React.JSX.Element {
  const items = rows
    .slice(0, count)
    .map((item) => <CategoryRowAt key={item.categoryId} {...{ item, rows, categories }} />);
  return <div className={cx(styles.lines, styles.table)}>{items}</div>;
}
