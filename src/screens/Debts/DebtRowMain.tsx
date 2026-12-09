import { debtShare } from '../../domain/debts/debtShare';
import { DebtAmount } from './DebtAmount';
import { DebtBar } from './DebtBar';
import type { DebtRowProps } from './DebtRowProps';
import styles from './Debts.module.css';
import { useOpenDebtSearch } from './useOpenDebtSearch';

export function DebtRowMain({ debt, side, scale }: DebtRowProps): React.JSX.Element {
  return (
    <button type="button" className={styles.rowMain} onClick={useOpenDebtSearch(debt)}>
      <span className={styles.name}>{debt.name}</span>
      <DebtAmount amount={debt.amount} />
      <DebtBar share={debtShare(debt.amount, scale)} side={side} />
    </button>
  );
}
