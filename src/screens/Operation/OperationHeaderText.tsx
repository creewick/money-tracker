import { formatDayHeader } from '../../domain/format/formatDayHeader';
import { prettyMerchantName } from '../../domain/merchants/prettyMerchantName';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useAccountName } from '../../state/useAccountName';
import { localToday } from '../../state/localToday';
import styles from './Operation.module.css';

export function OperationHeaderText({ record }: { record: OperationRecord }): React.JSX.Element {
  const { merchant, date } = record.operation;
  return (
    <>
      <span className={styles.merchant}>{prettyMerchantName(merchant)}</span>
      <DateAndAccount date={date} accountId={record.accountId} />
    </>
  );
}

type Place = { date: string; accountId: string };

function DateAndAccount({ date, accountId }: Place): React.JSX.Element {
  const parts = [formatDayHeader(date, localToday()), useAccountName(accountId)];
  return <span className={styles.date}>{parts.join(' · ')}</span>;
}
