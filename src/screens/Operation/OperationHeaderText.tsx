import { formatDayHeader } from '../../domain/format/formatDayHeader';
import { prettyMerchantName } from '../../domain/merchants/prettyMerchantName';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { localToday } from '../../state/localToday';
import styles from './Operation.module.css';

export function OperationHeaderText({ record }: { record: OperationRecord }): React.JSX.Element {
  const { merchant, date } = record.operation;
  return (
    <>
      <span className={styles.merchant}>{prettyMerchantName(merchant)}</span>
      <span className={styles.date}>{formatDayHeader(date, localToday())}</span>
    </>
  );
}
