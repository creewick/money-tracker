import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import { NBSP } from '../../domain/format/NBSP';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useFoundTotal } from './useFoundTotal';
import styles from './Browse.module.css';

type Props = { records: readonly OperationRecord[] };

export function FoundSummary({ records }: Props): React.JSX.Element {
  const total = `${formatSignedAmount(useFoundTotal(records))}${NBSP}₸`;
  return <span className={styles.count}>{`${String(records.length)} · ${total}`}</span>;
}
