import type { Category } from '../../domain/categories/Category';
import { bindArg } from '../../ui/bindArg';
import { IconChip } from '../../ui/IconChip/IconChip';
import type { CategoryShareItem } from './CategoryShareItem';
import { RowFigures } from './RowFigures';
import { ShareBar } from './ShareBar';
import styles from './Categories.module.css';

type Props = { item: CategoryShareItem; onOpen: (category: Category) => void };

export function CategoryAmountRow({ item, onOpen }: Props): React.JSX.Element {
  const { row, category, share, fill } = item;
  return (
    <button type="button" className={styles.row} onClick={bindArg(onOpen, category)}>
      <IconChip color={category.color} icon={category.icon} solid />
      <RowFigures name={category.name} share={share} amount={row.amount} />
      <ShareBar color={category.color} fill={fill} />
    </button>
  );
}
