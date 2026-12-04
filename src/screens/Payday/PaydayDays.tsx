import { DAY_FORMS } from '../../domain/format/DAY_FORMS';
import { plural } from '../../domain/format/plural';
import styles from './Payday.module.css';

export function PaydayDays({ days }: { days: number }): React.JSX.Element {
  if (days === 0)
    return <div className={styles.center}>{<span className={styles.today}>сегодня</span>}</div>;
  return (
    <div className={styles.center}>
      <span className={styles.days}>{days}</span>
      <span className={styles.daysUnit}>{plural(days, DAY_FORMS)}</span>
    </div>
  );
}
