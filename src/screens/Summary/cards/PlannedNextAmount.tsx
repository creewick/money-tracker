import { formatSignedAmount } from '../../../domain/format/formatSignedAmount';
import { NBSP } from '../../../domain/format/NBSP';
import styles from './PlannedCard.module.css';

export function PlannedNextAmount({ amount }: { amount: number }): React.JSX.Element {
  const tone = amount > 0 ? 'income' : 'expense';
  return (
    <span
      className={styles.amount}
      data-tone={tone}
    >{`${formatSignedAmount(amount)}${NBSP}₸`}</span>
  );
}
