import { paydayTitle } from '../../domain/payday/paydayTitle';
import { paydayWhen } from '../../domain/payday/paydayWhen';
import type { PaydayView } from './PaydayView';
import styles from './Payday.module.css';

export function PaydayHeading({ payday, today }: PaydayView): React.JSX.Element {
  return (
    <header className={styles.heading}>
      <h2 className={styles.title}>{paydayTitle(payday.days)}</h2>
      <p className={styles.when}>{paydayWhen(payday, today)}</p>
    </header>
  );
}
