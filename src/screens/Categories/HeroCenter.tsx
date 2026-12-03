import { CardValue } from '../../ui/GlassCard/CardValue';
import styles from './Categories.module.css';

type Props = { value: string; caption: string };

export function HeroCenter({ value, caption }: Props): React.JSX.Element {
  return (
    <div className={styles.center}>
      <CardValue unit="₸">{value}</CardValue>
      <span className={styles.caption}>{caption}</span>
    </div>
  );
}
