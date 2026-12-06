import styles from './Months.module.css';

const NO_VALUE = '—';

export function MonthValue({ value }: { value: string }): React.JSX.Element {
  return (
    <span className={styles.value}>
      {value}
      {value === NO_VALUE ? null : <span className={styles.unit}>₸</span>}
    </span>
  );
}
