import { operationRef } from '../../domain/overrides/operationRef';
import type { DayGroup } from '../../domain/search/DayGroup';
import { OperationRow } from './OperationRow';
import styles from './OperationList.module.css';

export function DayRows({ group }: { group: DayGroup }): React.JSX.Element {
  return (
    <div className={styles.group}>
      {group.records.map((record) => (
        <OperationRow key={operationRef(record.accountId, record.operation.key)} record={record} />
      ))}
    </div>
  );
}
