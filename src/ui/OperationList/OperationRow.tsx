import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useCategoryOf } from '../../state/useCategoryOf';
import { IconChip } from '../IconChip/IconChip';
import { OperationAmount } from './OperationAmount';
import { OperationText } from './OperationText';
import { useOpenOperation } from './useOpenOperation';
import styles from './OperationList.module.css';

export function OperationRow({ record }: { record: OperationRecord }): React.JSX.Element {
  const { color, icon, name, kind } = useCategoryOf(record.categoryId);
  return (
    <button type="button" className={styles.row} onClick={useOpenOperation(record)}>
      <IconChip color={color} icon={icon} solid />
      <OperationText operation={record.operation} categoryName={name} />
      <OperationAmount amount={record.operation.amount} internal={kind === 'internal'} />
    </button>
  );
}
