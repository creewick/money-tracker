import { DebtRow } from './DebtRow';
import type { DebtListProps } from './DebtListProps';
import styles from './Debts.module.css';

const NO_DEBTS = 'Нет долгов';

export function DebtRows({ debts, side, scale }: DebtListProps): React.JSX.Element {
  const rows = debts.map((debt) => <DebtRow key={debt.key} {...{ debt, side, scale }} />);
  const empty = <p className={styles.empty}>{NO_DEBTS}</p>;
  return (
    <div className={styles.groupBody}>
      <div>{rows.length === 0 ? empty : rows}</div>
    </div>
  );
}
