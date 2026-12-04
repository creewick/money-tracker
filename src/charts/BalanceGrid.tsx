import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartLayer } from './BalanceChartLayer';
import { BalanceTickLine } from './BalanceTickLine';
import styles from './balanceChart.module.css';

export function BalanceGrid({ geo }: Pick<BalanceChartLayer, 'geo'>): React.JSX.Element {
  const edge = { x1: 0.5, x2: 0.5, y1: BALANCE_CHART.top, y2: geo.baseline };
  const lines = geo.ticks.map((tick) => <BalanceTickLine key={tick} tick={tick} geo={geo} />);
  return (
    <g>
      {lines}
      <line className={styles.grid} {...edge} />
    </g>
  );
}
