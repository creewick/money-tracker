import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useCategoryOf } from '../../state/useCategoryOf';
import { IconChip } from '../IconChip/IconChip';
import { OperationAmount } from './OperationAmount';
import { OperationText } from './OperationText';
import styles from './OperationList.module.css';

export function OperationRow({ record }: { record: OperationRecord }): React.JSX.Element {
  const category = useCategoryOf(record.categoryId);
  return (
    <div className={styles.row}>
      <IconChip color={category.color} icon={category.icon} solid />
      <OperationText operation={record.operation} categoryName={category.name} />
      <OperationAmount amount={record.operation.amount} internal={category.kind === 'internal'} />
    </div>
  );
}
