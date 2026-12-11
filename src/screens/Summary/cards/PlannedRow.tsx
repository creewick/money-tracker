import type { Category } from '../../../domain/categories/Category';
import { formatDayMonth } from '../../../domain/format/formatDayMonth';
import { categoryLookup } from '../../../ui/categoryLookup';
import { IconChip } from '../../../ui/IconChip/IconChip';
import type { PlannedLine } from './PlannedLine';
import { PlannedNextAmount } from './PlannedNextAmount';
import styles from './OperationsFoot.module.css';

type Props = { line: PlannedLine; categories: readonly Category[] };

export function PlannedRow({ line, categories }: Props): React.JSX.Element {
  const { color, icon } = categoryLookup(categories)(line.categoryId);
  return (
    <div className={styles.line}>
      <IconChip color={color} icon={icon} solid />
      <span className={styles.name}>{`${line.name}, ${formatDayMonth(line.date)}`}</span>
      <PlannedNextAmount amount={line.amount} />
    </div>
  );
}
