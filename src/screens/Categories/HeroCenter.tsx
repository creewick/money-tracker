import { HeroSum } from './HeroSum';
import styles from './Categories.module.css';

const NO_VALUE = '—';

export function HeroCenter({ value }: { value: string | null }): React.JSX.Element {
  return (
    <div className={styles.center}>
      {<HeroSum text={value ?? NO_VALUE} unit={value !== null} />}
    </div>
  );
}
