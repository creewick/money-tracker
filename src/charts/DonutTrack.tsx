import { donutCircle } from './donutCircle';
import styles from './charts.module.css';

export function DonutTrack({ empty }: { empty: boolean }): React.JSX.Element {
  return <circle className={styles.donutTrack} {...donutCircle()} data-empty={empty} />;
}
