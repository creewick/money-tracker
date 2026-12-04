import { BalanceModeBar } from './BalanceModeBar';
import { BalancePager } from './BalancePager';
import { BalanceSummary } from './BalanceSummary';
import type { BalanceViewProps } from './BalanceViewProps';
import styles from './Balance.module.css';

export function BalanceChartSection(props: BalanceViewProps): React.JSX.Element {
  return (
    <section className={styles.chartSection}>
      {props.wide ? null : <BalanceModeBar {...props} />}
      <BalanceSummary {...props} />
      <BalancePager {...props} />
    </section>
  );
}
