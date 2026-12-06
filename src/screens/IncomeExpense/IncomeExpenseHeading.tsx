import { formatMonthName } from '../../domain/format/formatMonthName';
import { monthStandingSubtitle } from '../../domain/summary/monthStandingSubtitle';
import { monthStandingTitle } from '../../domain/summary/monthStandingTitle';
import type { MonthTotals } from '../../domain/summary/MonthTotals';
import styles from './IncomeExpense.module.css';

type Props = { totals: MonthTotals; month: string };

export function IncomeExpenseHeading({ totals, month }: Props): React.JSX.Element {
  return (
    <header className={styles.heading}>
      <span className={styles.month}>{formatMonthName(month)}</span>
      <h2 className={styles.title}>{monthStandingTitle(totals)}</h2>
      <p className={styles.subtitle}>{monthStandingSubtitle(totals)}</p>
    </header>
  );
}
