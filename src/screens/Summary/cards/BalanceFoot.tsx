import type { Account } from '../../../domain/accounts/Account';
import { formatAmount } from '../../../domain/format/formatAmount';
import { NBSP } from '../../../domain/format/NBSP';
import { AccountColumns } from './AccountColumns';
import styles from './BalanceFoot.module.css';

type Props = { accounts: readonly Account[] | null; monthEnd: number | null };

export function BalanceFoot({ accounts, monthEnd }: Props): React.JSX.Element {
  return (
    <div className={styles.foot}>
      {accounts === null ? null : <AccountColumns accounts={accounts} />}
      {monthEnd === null ? null : <MonthEndLine value={monthEnd} />}
    </div>
  );
}

function MonthEndLine({ value }: { value: number }): React.JSX.Element {
  return <div className={styles.monthEnd}>{`${formatAmount(value)}${NBSP}₸ к концу месяца`}</div>;
}
