import { keptPercent } from '../../domain/summary/keptPercent';
import type { MonthTotals } from '../../domain/summary/MonthTotals';
import { PercentText } from './PercentText';
import styles from './IncomeExpense.module.css';

export function KeptPercent({ totals }: { totals: MonthTotals }): React.JSX.Element | null {
  const percent = keptPercent(totals);
  if (percent === null) return null;
  return <div className={styles.center}>{<PercentText percent={percent} />}</div>;
}
