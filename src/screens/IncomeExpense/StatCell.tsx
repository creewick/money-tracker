import { StatBody } from './StatBody';
import type { StatCellData } from './StatCellData';
import styles from './IncomeExpense.module.css';

type Props = { data: StatCellData; onOpen: (() => void) | undefined };

export function StatCell({ data, onOpen }: Props): React.JSX.Element {
  const body = <StatBody data={data} chevron={onOpen !== undefined} />;
  if (onOpen === undefined) return <div className={styles.stat}>{body}</div>;
  return (
    <button type="button" className={styles.stat} onClick={onOpen}>
      {body}
    </button>
  );
}
