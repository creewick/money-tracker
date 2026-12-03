import { formatMoney } from '../../domain/format/formatMoney';
import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import { NBSP } from '../../domain/format/NBSP';
import { amountTone } from './amountTone';
import styles from './OperationList.module.css';

type Props = { amount: number; internal: boolean };

export function OperationAmount({ amount, internal }: Props): React.JSX.Element {
  const text = amount > 0 ? `${formatSignedAmount(amount)}${NBSP}₸` : formatMoney(-amount);
  return (
    <span className={styles.amount} data-tone={amountTone(amount, internal)}>
      {text}
    </span>
  );
}
