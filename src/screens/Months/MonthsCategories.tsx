import { MonthRows } from './MonthRows';
import { MonthsTableHead } from './MonthsTableHead';
import type { MonthsViewProps } from './MonthsViewProps';
import { useMonthTable } from './useMonthTable';
import styles from './Months.module.css';

export function MonthsCategories(view: MonthsViewProps): React.JSX.Element | null {
  const table = useMonthTable(view);
  if (table.rows.length === 0) return null;
  return (
    <section className={styles.table} style={{ '--aw': `${String(table.width)}px` }}>
      <MonthsTableHead month={table.month} />
      <MonthRows {...table} />
    </section>
  );
}
