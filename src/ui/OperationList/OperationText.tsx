import { prettyMerchantName } from '../../domain/merchants/prettyMerchantName';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useAccountName } from '../../state/useAccountName';
import { commentOf } from '../../domain/overrides/commentOf';
import { noteOf } from '../../domain/overrides/noteOf';
import styles from './OperationList.module.css';

type Props = { record: OperationRecord; categoryName: string };

export function OperationText(props: Props): React.JSX.Element {
  const { operation } = props.record;
  const title = commentOf(operation) || prettyMerchantName(operation.merchant);
  return (
    <span className={styles.main}>
      <span className={styles.name}>{title}</span>
      <OperationSubline {...props} />
    </span>
  );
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
