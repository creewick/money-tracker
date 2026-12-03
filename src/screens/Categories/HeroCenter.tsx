import styles from './Categories.module.css';

const NO_VALUE = '—';
const LONG_FROM_CHARS = 8;

export function HeroCenter({ value }: { value: string | null }): React.JSX.Element {
  return (
    <div className={styles.center}>
      <span className={styles.sum} data-long={(value ?? '').length >= LONG_FROM_CHARS}>
        {value ?? NO_VALUE}
        {value === null ? null : <span className={styles.sumUnit}>₸</span>}
      </span>
    </div>
  );
}
