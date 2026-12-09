import type { DebtSide } from '../../domain/debts/DebtSide';
import { debtShare } from '../../domain/debts/debtShare';
import { DebtAmount } from './DebtAmount';
import { DebtBar } from './DebtBar';
import { DebtTitle } from './DebtTitle';
import styles from './Debts.module.css';

type Props = { title: string; side: DebtSide; total: number; scale: number; onToggle: () => void };

export function DebtListHead({ title, side, total, scale, onToggle }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.head} onClick={onToggle}>
      <DebtTitle title={title} />
      <DebtAmount amount={total} />
      <DebtBar share={debtShare(total, scale)} side={side} />
    </button>
  );
}
