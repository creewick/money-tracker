import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { GaugeDot } from './GaugeDot';
import styles from './charts.module.css';

export function GaugeMark({ share }: { share: number }): React.JSX.Element {
  const angle = Math.max(-1, Math.min(1, share)) * GAUGE_SHAPE.sweep;
  const run = { '--angle': `${String(angle)}deg` };
  const dot = <GaugeDot side={share < 0 ? 'deficit' : 'surplus'} />;
  return (
    <g className={styles.gaugeRun} style={run}>
      {dot}
    </g>
  );
}
