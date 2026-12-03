import { useCategoryOf } from '../../state/useCategoryOf';
import { IconChip } from '../../ui/IconChip/IconChip';
import { HeaderAmount } from './HeaderAmount';
import { OperationHeaderText } from './OperationHeaderText';
import type { RecordProps } from './RecordProps';
import styles from './Operation.module.css';

export function OperationHeader({ record }: RecordProps): React.JSX.Element {
  const { color, icon, kind } = useCategoryOf(record.categoryId);
  return (
    <header className={styles.header}>
      <IconChip color={color} icon={icon} solid large />
      <HeaderAmount amount={record.operation.amount} kind={kind} />
      <OperationHeaderText record={record} />
    </header>
  );
}
