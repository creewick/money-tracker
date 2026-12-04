import type { BalanceMark } from '../domain/balance/BalanceMark';
import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartGeometry } from './BalanceChartGeometry';
import styles from './balanceChart.module.css';

const MIN_DIVIDER_X = 1;

type Props = { mark: BalanceMark; geo: BalanceChartGeometry };

export function BalanceMarkLabel({ mark, geo }: Props): React.JSX.Element {
  const x = geo.x(mark.date);
  const { top, dividerBottom, labelInset, labelBottom } = BALANCE_CHART;
  const divider = { x1: x, x2: x, y1: top, y2: geo.height - dividerBottom };
  const text = <text {...{ x: x + labelInset, y: geo.height - labelBottom }}>{mark.text}</text>;
  const line = x > MIN_DIVIDER_X ? <line className={styles.divider} {...divider} /> : null;
  return <g className={styles.label}>{[line, text]}</g>;
}
