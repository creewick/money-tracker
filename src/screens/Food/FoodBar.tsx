import styles from '../Rule/Rule.module.css';
import { foodBarStyle } from './foodBarStyle';

type Props = { color: string; fill: number };

export function FoodBar({ color, fill }: Props): React.JSX.Element {
  return (
    <span className={styles.track}>
      <i className={styles.bar} style={foodBarStyle(color, fill)} />
    </span>
  );
}
