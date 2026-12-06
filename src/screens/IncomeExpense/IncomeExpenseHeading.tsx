import { monthStandingSubtitle } from '../../domain/summary/monthStandingSubtitle';
import { monthStandingTitle } from '../../domain/summary/monthStandingTitle';
import type { MonthTotals } from '../../domain/summary/MonthTotals';
import styles from './IncomeExpense.module.css';

export function IncomeExpenseHeading({ totals }: { totals: MonthTotals }): React.JSX.Element {
  return (
    <header className={styles.heading}>
      <h2 className={styles.title}>{monthStandingTitle(totals)}</h2>
      <p className={styles.subtitle}>{monthStandingSubtitle(totals)}</p>
    </header>
  );
}
