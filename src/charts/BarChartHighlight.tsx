import type { BarChartLayer } from './BarChartLayer';
import { slotCenter } from './slotCenter';
import styles from './barChart.module.css';

export function BarChartHighlight({ data, geo }: BarChartLayer): React.JSX.Element | null {
  if (data.selected === null) return null;
  const x = slotCenter(geo, data.selected);
  return <line className={styles.highlight} x1={x} x2={x} y1={0} y2={geo.baseline} />;
}
