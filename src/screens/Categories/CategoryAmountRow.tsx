import { IconChip } from '../../ui/IconChip/IconChip';
import type { CategoryShareItem } from './CategoryShareItem';
import { RowFigures } from './RowFigures';
import { ShareBar } from './ShareBar';
import styles from './Categories.module.css';

export function CategoryAmountRow(item: CategoryShareItem): React.JSX.Element {
  const { row, category, share, fill } = item;
  return (
    <div className={styles.row}>
      <IconChip color={category.color} icon={category.icon} />
      <RowFigures name={category.name} share={share} amount={row.amount} />
      <ShareBar color={category.color} fill={fill} />
    </div>
  );
}
