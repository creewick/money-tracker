import { DONUT_SHAPE } from './DONUT_SHAPE';
import { DonutMaskedArcs } from './DonutMaskedArcs';
import type { DonutPart } from './DonutPart';
import { donutSegments } from './donutSegments';
import { DonutTrack } from './DonutTrack';
import styles from './charts.module.css';

const VIEW_BOX = `0 0 ${String(DONUT_SHAPE.size)} ${String(DONUT_SHAPE.size)}`;

export function Donut({ parts }: { parts: readonly DonutPart[] }): React.JSX.Element {
  const segments = donutSegments(parts);
  return (
    <svg className={styles.chart} viewBox={VIEW_BOX} aria-hidden="true">
      <DonutTrack empty={segments.length === 0} />
      <DonutMaskedArcs segments={segments} />
    </svg>
  );
}
