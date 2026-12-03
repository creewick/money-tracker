import type { MonthSwiperProps } from './MonthSwiperProps';
import styles from './MonthSwiper.module.css';

type Props = Pick<MonthSwiperProps, 'months' | 'page'>;

export function MonthPages({ months, page }: Props): React.JSX.Element {
  const pages = months.map((month) => (
    <div key={month} className={styles.page}>
      {page(month)}
    </div>
  ));
  return <>{pages}</>;
}
