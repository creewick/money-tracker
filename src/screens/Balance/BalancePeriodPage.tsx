import { BalanceChart } from '../../charts/BalanceChart';
import { balanceChartData } from './balanceChartData';
import type { BalanceViewProps } from './BalanceViewProps';
import styles from './Balance.module.css';

type Props = { from: string; view: BalanceViewProps; reveal: boolean };

export function BalancePeriodPage({ from, view, reveal }: Props): React.JSX.Element {
  const { chart } = view;
  const index = chart.periods.findIndex((p) => p.from === from);
  const current = chart.periods.findIndex((p) => p.from === chart.period.from);
  const data = Math.abs(index - current) > 1 ? null : balanceChartData(view, index);
  if (data === null) return <div className={styles.emptyPage} />;
  return <BalanceChart data={data} onPick={chart.setSelected} reveal={reveal} />;
}
