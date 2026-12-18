import type { Category } from '../../domain/categories/Category';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { CategoryAmountRow } from './CategoryAmountRow';
import { categoryShareItems } from './categoryShareItems';
import styles from './Categories.module.css';

type Props = {
  rows: readonly CategoryAmount[];
  categories: readonly Category[];
  onOpen: (category: Category) => void;
};

export function CategoryAmountList({ rows, categories, onOpen }: Props): React.JSX.Element {
  return (
    <div className={styles.list}>
      {categoryShareItems(rows, categories).map((item) => (
        <CategoryAmountRow key={item.row.categoryId} item={item} onOpen={onOpen} />
      ))}
    </div>
  );
}
