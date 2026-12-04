import { findBalancePoint } from '../../domain/balance/findBalancePoint';
import { BalanceHead } from './BalanceHead';
import { BalanceTip } from './BalanceTip';
import type { BalanceViewProps } from './BalanceViewProps';
import styles from './Balance.module.css';

export function BalanceSummary(props: BalanceViewProps): React.JSX.Element {
  const { selected, period } = props.chart;
  const point = selected === null ? null : findBalancePoint(props.forecast.timeline, selected);
  return (
    <div className={styles.summary} data-selected={point !== null}>
      <BalanceHead {...props} />
      {point === null ? null : <BalanceTip point={point} period={period} />}
    </div>
  );
}
