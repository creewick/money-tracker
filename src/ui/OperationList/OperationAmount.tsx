import { amountTone } from './amountTone';
import { operationAmountText } from './operationAmountText';
import styles from './OperationList.module.css';

type Props = { amount: number; internal: boolean };

export function OperationAmount({ amount, internal }: Props): React.JSX.Element {
  return (
    <span className={styles.amount} data-tone={amountTone(amount, internal)}>
      {operationAmountText(amount, internal)}
    </span>
  );
}
