import { monthStandingSubtitle } from '../../domain/summary/monthStandingSubtitle';
import { monthStandingTitle } from '../../domain/summary/monthStandingTitle';
import type { YearFigures } from '../Year/YearFigures';
import styles from '../IncomeExpense/IncomeExpense.module.css';

export function YearTotalsHeading({ figures }: { figures: YearFigures }): React.JSX.Element {
  const { year, totals } = figures;
  return (
    <header className={styles.heading}>
      <span className={styles.month}>{`${year} год`}</span>
      <h2 className={styles.title}>{monthStandingTitle(totals, false)}</h2>
      <p className={styles.subtitle}>{monthStandingSubtitle(totals)}</p>
    </header>
  );
}
