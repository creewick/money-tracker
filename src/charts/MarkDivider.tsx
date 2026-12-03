import { BAR_CHART } from './BAR_CHART';
import styles from './barChart.module.css';

const DIVIDER_BOTTOM = 4;

export function MarkDivider({ x, height }: { x: number; height: number }): React.JSX.Element {
  const y2 = height - DIVIDER_BOTTOM;
  return <line className={styles.divider} x1={x} x2={x} y1={BAR_CHART.top} y2={y2} />;
}
