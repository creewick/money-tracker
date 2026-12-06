import type { FoodVerdictText } from '../../domain/food/FoodVerdictText';
import { formatMonthName } from '../../domain/format/formatMonthName';
import styles from '../IncomeExpense/IncomeExpense.module.css';

type Props = { verdict: FoodVerdictText; month: string };

export function FoodHeading({ verdict, month }: Props): React.JSX.Element {
  return (
    <header className={styles.heading}>
      <span className={styles.month}>{formatMonthName(month)}</span>
      <h2 className={styles.title}>{verdict.title}</h2>
      {verdict.sub === '' ? null : <p className={styles.subtitle}>{verdict.sub}</p>}
    </header>
  );
}
