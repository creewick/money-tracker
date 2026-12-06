import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugeArc } from './gaugeArc';
import styles from './charts.module.css';

export function GaugeArcs({ angle }: { angle: number }): React.JSX.Element {
  return (
    <>
      <path className={styles.gaugeIncome} d={gaugeArc(-GAUGE_SHAPE.sweep, angle)} />
      <path className={styles.gaugeExpense} d={gaugeArc(angle, GAUGE_SHAPE.sweep)} />
    </>
  );
}
