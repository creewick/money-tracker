import { formatDayHeader } from '../../domain/format/formatDayHeader';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useAccountName } from '../../state/useAccountName';
import { useMerchantTitle } from '../../state/useMerchantTitle';
import { localToday } from '../../state/localToday';
import styles from './Operation.module.css';

export function OperationHeaderText({ record }: { record: OperationRecord }): React.JSX.Element {
  const { date } = record.operation;
  return (
    <>
      <span className={styles.merchant}>{useMerchantTitle(record.operation)}</span>
      <DateAndAccount date={date} accountId={record.accountId} />
    </>
  );
}

type Place = { date: string; accountId: string };

function DateAndAccount({ date, accountId }: Place): React.JSX.Element {
  const parts = [formatDayHeader(date, localToday()), useAccountName(accountId)];
  return <span className={styles.date}>{parts.join(' · ')}</span>;
}
