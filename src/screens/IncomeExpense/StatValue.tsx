import styles from './IncomeExpense.module.css';

const NO_VALUE = '—';

export function StatValue({ value }: { value: string }): React.JSX.Element {
  return (
    <span className={styles.statValue}>
      {value}
      {value === NO_VALUE ? null : <span className={styles.statUnit}>₸</span>}
    </span>
  );
}
