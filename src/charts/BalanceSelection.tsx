import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartLayer } from './BalanceChartLayer';
import styles from './balanceChart.module.css';

export function BalanceSelection({ data, geo }: BalanceChartLayer): React.JSX.Element | null {
  const point = data.points.find((p) => p.date === data.selected);
  if (point === undefined) return null;
  const x = geo.x(point.date);
  const dot = { cx: x, cy: geo.y(point.value), r: BALANCE_CHART.selectedDot };
  const line = <line key="l" className={styles.highlight} x1={x} x2={x} y1={0} y2={geo.baseline} />;
  return <g>{[line, <circle key="d" className={styles.dot} {...dot} />]}</g>;
}
