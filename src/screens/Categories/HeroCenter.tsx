import styles from './Categories.module.css';

const NO_VALUE = '—';

export function HeroCenter({ value }: { value: string | null }): React.JSX.Element {
  return (
    <div className={styles.center}>
      <span className={styles.sum}>
        {value ?? NO_VALUE}
        {value === null ? null : <span className={styles.sumUnit}>₸</span>}
      </span>
    </div>
  );
}
