import { amountColumnWidth } from '../../ui/amountColumnWidth';
import { TableHeader } from '../Categories/TableHeader';
import type { AmountEntry } from './AmountItem';
import { YearAmountList } from './YearAmountList';
import styles from '../Categories/Categories.module.css';

type Props = { title: string; entries: readonly AmountEntry[] };

export function YearAmountTable({ title, entries }: Props): React.JSX.Element {
  const width = amountColumnWidth(entries.map((entry) => entry.amount));
  return (
    <section className={styles.table} style={{ '--aw': `${String(width)}px` }}>
      <TableHeader title={title} />
      <YearAmountList entries={entries} />
    </section>
  );
}
