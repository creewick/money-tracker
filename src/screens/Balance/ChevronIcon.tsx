import styles from './Balance.module.css';

export function ChevronIcon(): React.JSX.Element {
  return (
    <svg className={styles.chevron} viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
