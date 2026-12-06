import type { BarChartGeometry } from './BarChartGeometry';
import { monthBarPath } from './monthBarPath';
import styles from './barChart.module.css';

const MIN_HEIGHT = 0.5;

type Props = {
  geo: BarChartGeometry;
  x: number;
  range: readonly [number, number];
  look: { fill: string; rounded: boolean; dim: boolean };
};

export function MonthBarPart({ geo, x, range, look }: Props): React.JSX.Element | null {
  const from = geo.y(range[0]);
  const to = geo.y(range[1]);
  if (Math.abs(from - to) < MIN_HEIGHT) return null;
  const d = monthBarPath({ x, from, to, width: geo.barWidth }, look.rounded);
  return <path className={styles.bar} d={d} style={{ fill: look.fill }} data-dim={look.dim} />;
}
