import { WEEKDAY_HEADERS } from './WEEKDAY_HEADERS';
import styles from './Planned.module.css';

export function WeekdayHeaders(): React.JSX.Element {
  const names = WEEKDAY_HEADERS.map((name) => (
    <span key={name} className={styles.weekday}>
      {name}
    </span>
  ));
  return <>{names}</>;
}
