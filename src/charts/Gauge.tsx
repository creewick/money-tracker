import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugeArc } from './gaugeArc';
import { GaugeMark } from './GaugeMark';
import styles from './charts.module.css';

const VIEW_BOX = `0 0 ${String(GAUGE_SHAPE.size)} ${String(GAUGE_SHAPE.size)}`;

export function Gauge({ share }: { share: number }): React.JSX.Element {
  return (
    <svg className={styles.chart} viewBox={VIEW_BOX} aria-hidden="true">
      <path className={styles.gaugeDeficit} d={gaugeArc(-GAUGE_SHAPE.sweep, 0)} />
      <path className={styles.gaugeSurplus} d={gaugeArc(0, GAUGE_SHAPE.sweep)} />
      <GaugeMark share={share} />
    </svg>
  );
}
