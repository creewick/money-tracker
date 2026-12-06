import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartLayer } from './BalanceChartLayer';
import { nowDotShare } from './nowDotShare';
import styles from './balanceChart.module.css';

export function BalanceNowDot({ data, geo, reveal }: BalanceChartLayer): React.JSX.Element | null {
  const point = data.points.find((p) => p.date === data.last);
  if (point === undefined || data.last <= data.period.from || data.last >= data.period.to)
    return null;
  const place = { cx: geo.x(point.date), cy: geo.y(point.value), r: BALANCE_CHART.nowDot };
  const className = reveal ? styles.nowDot : styles.nowDotStill;
  const style = { '--dot-at': nowDotShare(data.points, geo, point.date) };
  return <circle className={className} {...place} style={style} />;
}
