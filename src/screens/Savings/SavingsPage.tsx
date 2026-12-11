import { MonthBarChart } from '../../charts/MonthBarChart';
import { isNearPage } from '../Months/isNearPage';
import { savingsChartData } from './savingsChartData';
import type { SavingsViewProps } from './SavingsViewProps';
import styles from '../Months/Months.module.css';

type Props = { from: string; view: SavingsViewProps };

export function SavingsPage({ from, view }: Props): React.JSX.Element {
  if (!isNearPage(view, from)) return <div className={styles.emptyPage} />;
  return <MonthBarChart data={savingsChartData(view, from)} onPick={view.setSelected} />;
}
