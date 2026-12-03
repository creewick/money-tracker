import { CardValue } from '../../ui/GlassCard/CardValue';
import styles from './Categories.module.css';

const NO_VALUE = '—';

export function HeroCenter({ value }: { value: string | null }): React.JSX.Element {
  return (
    <div className={styles.center}>
      <CardValue unit={value === null ? undefined : '₸'}>{value ?? NO_VALUE}</CardValue>
    </div>
  );
}
