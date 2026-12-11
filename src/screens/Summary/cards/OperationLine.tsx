import type { Category } from '../../../domain/categories/Category';
import { categoryOf } from '../../../domain/categories/categoryOf';
import type { StatementOperation } from '../../../domain/statement/StatementOperation';
import { categoryLookup } from '../../../ui/categoryLookup';
import { IconChip } from '../../../ui/IconChip/IconChip';
import { PlannedNextAmount } from './PlannedNextAmount';
import styles from './OperationsFoot.module.css';

function operationName({ merchant, note }: StatementOperation): string {
  return merchant === '' ? note : merchant;
}

type Props = { operation: StatementOperation; categories: readonly Category[] };

export function OperationLine({ operation, categories }: Props): React.JSX.Element {
  const { color, icon } = categoryLookup(categories)(categoryOf(operation, categories));
  return (
    <div className={styles.line}>
      <IconChip color={color} icon={icon} solid />
      <span className={styles.name}>{operationName(operation)}</span>
      <PlannedNextAmount amount={operation.amount} />
    </div>
  );
}
