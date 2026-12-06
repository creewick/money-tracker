import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import { MonthsPage } from './MonthsPage';
import type { MonthsViewProps } from './MonthsViewProps';
import styles from './Months.module.css';

export function MonthsPager(view: MonthsViewProps): React.JSX.Element {
  const page = (from: string): React.JSX.Element => <MonthsPage from={from} view={view} />;
  const swiper = (
    <MonthSwiper months={view.pages} selected={view.page} onSelect={view.setPage} page={page} />
  );
  return <div className={styles.pager}>{swiper}</div>;
}
