import type { Category } from '../../../domain/categories/Category';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { CategoryChip } from './CategoryChip';
import styles from './CategoryChips.module.css';

type Props = {
  rows: readonly CategoryAmount[];
  categories: readonly Category[];
  count: number;
};

export function CategoryChips({ rows, categories, count }: Props): React.JSX.Element {
  const chip = ({ categoryId }: CategoryAmount): React.JSX.Element => (
    <CategoryChip key={categoryId} id={categoryId} categories={categories} />
  );
  return <div className={styles.chips}>{rows.slice(0, count).map(chip)}</div>;
}
