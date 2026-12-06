import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import { SavingsPage } from './SavingsPage';
import type { SavingsViewProps } from './SavingsViewProps';
import styles from '../Months/Months.module.css';

export function SavingsPager(view: SavingsViewProps): React.JSX.Element {
  const page = (from: string): React.JSX.Element => <SavingsPage from={from} view={view} />;
  const swiper = (
    <MonthSwiper months={view.pages} selected={view.page} onSelect={view.setPage} page={page} />
  );
  return <div className={styles.pager}>{swiper}</div>;
}
