import { BalanceChartLayers } from './BalanceChartLayers';
import type { BalanceChartLayer } from './BalanceChartLayer';
import styles from './balanceChart.module.css';

export function BalanceChartSvg(layer: BalanceChartLayer): React.JSX.Element {
  const { width, height } = layer.geo;
  const viewBox = `0 0 ${String(width)} ${String(height)}`;
  return (
    <svg className={styles.svg} {...{ width, height, viewBox }} aria-hidden="true">
      <BalanceChartLayers {...layer} />
    </svg>
  );
}
