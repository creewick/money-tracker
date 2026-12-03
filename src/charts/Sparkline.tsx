import { ChartSvg } from './ChartSvg';
import { sparklinePoints } from './sparklinePoints';
import { toPolylinePoints } from './toPolylinePoints';
import styles from './charts.module.css';

const DOT_RADIUS = 4;

export function Sparkline({ values }: { values: readonly number[] }): React.JSX.Element {
  const points = sparklinePoints(values);
  const last = points.at(-1) ?? { x: 0, y: 0 };
  return (
    <ChartSvg motion="wipe">
      <polyline className={styles.line} points={toPolylinePoints(points)} />
      <circle className={styles.dot} cx={last.x} cy={last.y} r={DOT_RADIUS} />
    </ChartSvg>
  );
}
