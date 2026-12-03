import { donutBandPath } from './donutBandPath';
import { donutCircle } from './donutCircle';
import type { DonutSegment } from './DonutSegment';
import styles from './charts.module.css';

const WHOLE = 99.9;

export function DonutSegmentView({ segment }: { segment: DonutSegment }): React.JSX.Element {
  const color = { stroke: segment.color, fill: segment.color };
  const ring = <circle className={styles.donutRing} {...donutCircle()} style={color} />;
  const d = donutBandPath(segment.start, segment.length);
  return segment.length >= WHOLE ? ring : <path className={styles.donutBand} d={d} style={color} />;
}
