import type { BarChartLayer } from './BarChartLayer';
import { roundedBarPath } from './roundedBarPath';
import { slotCenter } from './slotCenter';
import styles from './barChart.module.css';

type Props = { index: number; value: number; layer: BarChartLayer };

export function BarShape({ index, value, layer: { data, geo } }: Props): React.JSX.Element {
  const x = slotCenter(geo, index) - geo.barWidth / 2;
  const y = geo.y(value);
  const dim = data.selected !== null && data.selected !== index;
  const d = roundedBarPath({ x, y, width: geo.barWidth, height: geo.baseline - y });
  return <path className={styles.bar} d={d} data-dim={dim} />;
}
