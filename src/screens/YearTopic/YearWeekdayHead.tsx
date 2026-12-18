import { formatAmount } from '../../domain/format/formatAmount';
import { MonthValue } from '../Months/MonthValue';
import styles from '../Months/Months.module.css';

export function YearWeekdayHead({ values }: { values: readonly number[] }): React.JSX.Element {
  const total = formatAmount(values.reduce((sum, value) => sum + value, 0));
  return (
    <div className={styles.head}>
      <span className={styles.label}>Расходы по дням недели</span>
      <MonthValue value={total} />
    </div>
  );
}
