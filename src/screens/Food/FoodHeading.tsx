import type { FoodVerdictText } from '../../domain/food/FoodVerdictText';
import styles from '../IncomeExpense/IncomeExpense.module.css';

type Props = { verdict: FoodVerdictText; label: string };

export function FoodHeading({ verdict, label }: Props): React.JSX.Element {
  return (
    <header className={styles.heading}>
      <span className={styles.month}>{label}</span>
      <h2 className={styles.title}>{verdict.title}</h2>
      {verdict.sub === '' ? null : <p className={styles.subtitle}>{verdict.sub}</p>}
    </header>
  );
}
