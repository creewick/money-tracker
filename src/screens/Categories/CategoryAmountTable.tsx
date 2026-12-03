import type { Category } from '../../domain/categories/Category';
import { formatMonthName } from '../../domain/format/formatMonthName';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { CategoryAmountList } from './CategoryAmountList';
import { TableHeader } from './TableHeader';
import { useAmountColumnWidth } from './useAmountColumnWidth';
import styles from './Categories.module.css';

type Props = { rows: readonly CategoryAmount[]; categories: readonly Category[]; month: string };

export function CategoryAmountTable(props: Props): React.JSX.Element {
  const width = useAmountColumnWidth(props.rows);
  return (
    <section className={styles.table} style={{ '--aw': `${String(width)}px` }}>
      <TableHeader title={formatMonthName(props.month)} />
      <CategoryAmountList {...props} />
    </section>
  );
}
