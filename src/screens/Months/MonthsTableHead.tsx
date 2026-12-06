import { formatMonthName } from '../../domain/format/formatMonthName';
import styles from './Months.module.css';

export function MonthsTableHead({ month }: { month: string }): React.JSX.Element {
  return (
    <div className={styles.tableHead}>
      <h2 className={styles.tableTitle}>Категории</h2>
      <span className={styles.headCell}>В среднем</span>
      <span className={styles.headCell}>{formatMonthName(month)}</span>
    </div>
  );
}
