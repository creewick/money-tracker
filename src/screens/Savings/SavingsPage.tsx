import { BalanceChart } from '../../charts/BalanceChart';
import { isNearPage } from '../Months/isNearPage';
import { savingsChartData } from './savingsChartData';
import type { SavingsViewProps } from './SavingsViewProps';
import monthStyles from '../Months/Months.module.css';
import styles from './Savings.module.css';

type Props = { from: string; view: SavingsViewProps };

export function SavingsPage({ from, view }: Props): React.JSX.Element {
  if (!isNearPage(view, from)) return <div className={monthStyles.emptyPage} />;
  const data = savingsChartData(view, from);
  return (
    <div className={styles.line}>
      <BalanceChart data={data} onPick={view.setSelected} reveal={false} />
    </div>
  );
}
