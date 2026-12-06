import { GAUGE_DIAL } from './GAUGE_DIAL';
import styles from './gauge.module.css';

export function GaugeArcs(): React.JSX.Element {
  return (
    <>
      <path className={styles.income} d={GAUGE_DIAL} />
      <path className={styles.expense} d={GAUGE_DIAL} />
    </>
  );
}
