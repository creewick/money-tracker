import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useAccountName } from '../../state/useAccountName';
import { useMerchantTitle } from '../../state/useMerchantTitle';
import { commentOf } from '../../domain/overrides/commentOf';
import { noteOf } from '../../domain/overrides/noteOf';
import styles from './OperationList.module.css';

type Props = { record: OperationRecord; categoryName: string };

export function OperationText(props: Props): React.JSX.Element {
  return (
    <span className={styles.main}>
      <OperationTitle record={props.record} />
      <OperationSubline {...props} />
    </span>
  );
}

function OperationTitle({ record }: { record: OperationRecord }): React.JSX.Element {
  const merchant = useMerchantTitle(record.operation);
  return <span className={styles.name}>{commentOf(record.operation) || merchant}</span>;
}

function OperationSubline({ record, categoryName }: Props): React.JSX.Element {
  const note = commentOf(record.operation) === '' ? noteOf(record.operation) : '';
  return (
    <span className={styles.subline}>
      <span className={styles.sub}>{[categoryName, note].filter(Boolean).join(' · ')}</span>
      <span className={styles.account}>{useAccountName(record.accountId)}</span>
    </span>
  );
}
