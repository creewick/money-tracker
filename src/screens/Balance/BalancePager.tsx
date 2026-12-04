import { useMemo } from 'react';
import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import { BalancePeriodPage } from './BalancePeriodPage';
import type { BalanceViewProps } from './BalanceViewProps';
import styles from './Balance.module.css';

export function BalancePager(props: BalanceViewProps): React.JSX.Element {
  const { periods, period, setPeriod } = props.chart;
  const starts = useMemo(() => periods.map((p) => p.from), [periods]);
  const page = (from: string): React.JSX.Element => <BalancePeriodPage from={from} view={props} />;
  return (
    <div className={styles.pager}>
      <MonthSwiper months={starts} selected={period.from} onSelect={setPeriod} page={page} />
    </div>
  );
}
