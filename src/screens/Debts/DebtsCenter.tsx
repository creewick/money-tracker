import type { DebtTotals } from '../../domain/debts/DebtTotals';
import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import styles from './Debts.module.css';

export function DebtsCenter({ totals }: { totals: DebtTotals }): React.JSX.Element {
  return (
    <div className={styles.center}>
      <span className={styles.net}>{formatSignedAmount(totals.owedToYou - totals.youOwe)}</span>
      <span className={styles.netUnit}>₸</span>
    </div>
  );
}
