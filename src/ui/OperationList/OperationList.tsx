import { groupByDay } from '../../domain/search/groupByDay';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { DayBlock } from './DayBlock';
import styles from './OperationList.module.css';

type Props = { records: readonly OperationRecord[]; today: string };

export function OperationList({ records, today }: Props): React.JSX.Element {
  return (
    <div className={styles.list}>
      {groupByDay(records).map((group) => (
        <DayBlock key={group.date} group={group} today={today} />
      ))}
    </div>
  );
}
