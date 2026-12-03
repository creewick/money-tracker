import { useMemo } from 'react';
import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import { PeriodPage } from './PeriodPage';
import type { ViewProps } from './ViewProps';
import styles from './Operations.module.css';

export function SpendingPager(props: ViewProps): React.JSX.Element {
  const { periods, period, setPeriod } = props.chart;
  const months = useMemo(() => periods.map((p) => p.from), [periods]);
  const page = (from: string): React.JSX.Element => <PeriodPage from={from} view={props} />;
  const swiper = (
    <MonthSwiper months={months} selected={period.from} onSelect={setPeriod} page={page} />
  );
  return <div className={styles.pager}>{swiper}</div>;
}
