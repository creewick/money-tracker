import styles from './IncomeExpense.module.css';

export function StatChevron(): React.JSX.Element {
  return (
    <svg className={styles.chevron} viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
