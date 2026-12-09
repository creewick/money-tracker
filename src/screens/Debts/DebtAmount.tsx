import { formatAmount } from '../../domain/format/formatAmount';
import { NBSP } from '../../domain/format/NBSP';
import styles from './Debts.module.css';

export function DebtAmount({ amount }: { amount: number }): React.JSX.Element {
  return <span className={styles.amount}>{`${formatAmount(amount)}${NBSP}₸`}</span>;
}
