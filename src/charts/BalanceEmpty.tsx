import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartLayer } from './BalanceChartLayer';
import styles from './balanceChart.module.css';

export function BalanceEmpty({ data, geo }: BalanceChartLayer): React.JSX.Element | null {
  if (data.points.length > 0) return null;
  const place = { x: geo.plotWidth / 2, y: (BALANCE_CHART.top + geo.baseline) / 2 };
  return (
    <text className={styles.label} {...place} textAnchor="middle">
      Нет данных
    </text>
  );
}
