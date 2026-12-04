import { formatAxisValue } from '../domain/format/formatAxisValue';
import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartGeometry } from './BalanceChartGeometry';
import styles from './balanceChart.module.css';

type Props = { tick: number; geo: BalanceChartGeometry };

export function BalanceTickLine({ tick, geo }: Props): React.JSX.Element {
  const y = geo.y(tick);
  const label = { x: geo.plotWidth + BALANCE_CHART.labelGap, y: y + BALANCE_CHART.labelShift };
  const across = { x1: 0, x2: geo.plotWidth, y1: y, y2: y };
  const line = <line key="l" className={styles.grid} {...across} />;
  const text = <text key="t" {...label} children={formatAxisValue(tick)} />;
  return <g className={styles.label}>{[line, text]}</g>;
}
