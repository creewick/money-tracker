import { MonthPages } from './MonthPages';
import type { MonthSwiperProps } from './MonthSwiperProps';
import { useMonthPager } from './useMonthPager';
import styles from './MonthSwiper.module.css';

export function MonthSwiper(props: MonthSwiperProps): React.JSX.Element {
  const ref = useMonthPager(props);
  return (
    <div ref={ref} className={styles.swiper} data-full-height={props.fullHeight === true}>
      <MonthPages months={props.months} page={props.page} />
    </div>
  );
}
