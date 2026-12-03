import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugePoint } from './gaugePoint';
import styles from './charts.module.css';

const TOP = gaugePoint(0);

export function GaugeDot({ side }: { side: 'deficit' | 'surplus' }): React.JSX.Element {
  const r = GAUGE_SHAPE.markRadius;
  return <circle className={styles.gaugeMark} cx={TOP.x} cy={TOP.y} r={r} data-side={side} />;
}
