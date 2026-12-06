import { chartArcPath } from './chartArcPath';
import type { ArtArc } from './ArtArc';
import styles from './ChartArt.module.css';

const RADIUS = 11;

export function ChartArtArc({ arc }: { arc: ArtArc }): React.JSX.Element {
  const d = chartArcPath(RADIUS, arc.from, arc.to);
  return <path className={styles.arc} style={{ stroke: arc.color }} d={d} />;
}
