import { formatAmount } from '../../domain/format/formatAmount';
import type { CategoryMonthRow } from '../../domain/monthly/CategoryMonthRow';
import styles from './Months.module.css';

const NO_VALUE = '—';

export function MonthRowFigures({ row }: { row: CategoryMonthRow }): React.JSX.Element {
  const average = row.average === null ? NO_VALUE : formatAmount(row.average);
  return (
    <>
      <span className={styles.average}>{average}</span>
      <span className={styles.now}>{formatAmount(row.now)}</span>
    </>
  );
}
