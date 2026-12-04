import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartLayer } from './BalanceChartLayer';
import styles from './balanceChart.module.css';

export function BalanceNowLine({ data, geo }: BalanceChartLayer): React.JSX.Element | null {
  const { last, period } = data;
  if (last <= period.from || last >= period.to) return null;
  const x = geo.x(last);
  return <line className={styles.now} x1={x} x2={x} y1={BALANCE_CHART.top} y2={geo.baseline} />;
}
