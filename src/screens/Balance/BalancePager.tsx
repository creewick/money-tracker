import { useMemo } from 'react';
import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import type { BalanceViewProps } from './BalanceViewProps';
import { useBalancePage } from './useBalancePage';
import styles from './Balance.module.css';

export function BalancePager(props: BalanceViewProps): React.JSX.Element {
  const { periods, period, setPeriod } = props.chart;
  const starts = useMemo(() => periods.map((p) => p.from), [periods]);
  const page = useBalancePage(props);
  const swiper = (
    <MonthSwiper months={starts} selected={period.from} onSelect={setPeriod} page={page} />
  );
  return <div className={styles.pager}>{swiper}</div>;
}
