import styles from './Planned.module.css';

const UNNAMED = 'Без названия';

export function PlannedRowText({ name, note }: { name: string; note: string }): React.JSX.Element {
  return (
    <span className={styles.main}>
      <span className={styles.name}>{name === '' ? UNNAMED : name}</span>
      <span className={styles.note}>{note}</span>
    </span>
  );
}
