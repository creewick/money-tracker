import { prettyMerchantName } from '../../domain/merchants/prettyMerchantName';
import type { StatementOperation } from '../../domain/statement/StatementOperation';
import { noteOf } from '../../domain/overrides/noteOf';
import styles from './OperationList.module.css';

type Props = { operation: StatementOperation; categoryName: string };

export function OperationText({ operation, categoryName }: Props): React.JSX.Element {
  return (
    <span className={styles.main}>
      <span className={styles.name}>{prettyMerchantName(operation.merchant)}</span>
      <span className={styles.sub}>
        {noteOf(operation) === '' ? categoryName : noteOf(operation)}
      </span>
    </span>
  );
}
