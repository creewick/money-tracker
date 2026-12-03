import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { OperationAmount } from '../../ui/OperationList/OperationAmount';
import styles from './Operation.module.css';

type Props = { amount: number; kind: CategoryKind };

export function HeaderAmount({ amount, kind }: Props): React.JSX.Element {
  const internal = kind === 'internal';
  return (
    <span className={styles.amount}>{<OperationAmount amount={amount} internal={internal} />}</span>
  );
}
