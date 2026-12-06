import { formatAmount } from '../../domain/format/formatAmount';
import styles from './Months.module.css';

type Props = { income: number; expenses: number };

export function TipSplit({ income, expenses }: Props): React.JSX.Element {
  return (
    <div className={styles.split}>
      <span className={styles.splitIncome}>{`+${formatAmount(income)}`}</span>
      <span className={styles.splitExpenses}>{`−${formatAmount(expenses)}`}</span>
    </div>
  );
}
