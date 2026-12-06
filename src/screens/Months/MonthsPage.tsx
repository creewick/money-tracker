import { MonthBarChart } from '../../charts/MonthBarChart';
import { isNearPage } from './isNearPage';
import type { MonthsViewProps } from './MonthsViewProps';
import { pageChartData } from './pageChartData';
import styles from './Months.module.css';

export function MonthsPage({
  from,
  view,
}: {
  from: string;
  view: MonthsViewProps;
}): React.JSX.Element {
  if (!isNearPage(view, from)) return <div className={styles.emptyPage} />;
  return <MonthBarChart data={pageChartData(view, from)} onPick={view.setSelected} />;
}
