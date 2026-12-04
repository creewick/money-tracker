import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import { NBSP } from '../../domain/format/NBSP';
import styles from './Planned.module.css';

type Props = { amount: number; approximate: boolean };

export function PlannedAmount({ amount, approximate }: Props): React.JSX.Element {
  const text = `${approximate ? `≈${NBSP}` : ''}${formatSignedAmount(amount)}${NBSP}₸`;
  return (
    <span className={styles.amount} data-tone={amount > 0 ? 'income' : 'expense'}>
      {text}
    </span>
  );
}
