import type { Category } from '../../domain/categories/Category';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { CategoryAmountList } from './CategoryAmountList';
import { TableHeader } from './TableHeader';
import { useAmountColumnWidth } from './useAmountColumnWidth';
import styles from './Categories.module.css';

type Props = {
  rows: readonly CategoryAmount[];
  categories: readonly Category[];
  title: string;
  onOpen: (category: Category) => void;
};

export function CategoryAmountTable({ title, ...list }: Props): React.JSX.Element {
  const width = useAmountColumnWidth(list.rows);
  return (
    <section className={styles.table} style={{ '--aw': `${String(width)}px` }}>
      <TableHeader title={title} />
      <CategoryAmountList {...list} />
    </section>
  );
}
