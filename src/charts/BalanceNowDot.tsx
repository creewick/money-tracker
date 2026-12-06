import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartLayer } from './BalanceChartLayer';
import styles from './balanceChart.module.css';

export function BalanceNowDot({ data, geo }: BalanceChartLayer): React.JSX.Element | null {
  const point = data.points.find((p) => p.date === data.last);
  if (point === undefined || data.last <= data.period.from || data.last >= data.period.to)
    return null;
  const place = { cx: geo.x(point.date), cy: geo.y(point.value), r: BALANCE_CHART.dot };
  return <circle className={styles.nowDot} {...place} />;
}
