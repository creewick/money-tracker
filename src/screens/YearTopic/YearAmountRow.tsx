import { IconChip } from '../../ui/IconChip/IconChip';
import { RowFigures } from '../Categories/RowFigures';
import { ShareBar } from '../Categories/ShareBar';
import type { AmountItem } from './AmountItem';
import styles from '../Categories/Categories.module.css';

export function YearAmountRow({ item }: { item: AmountItem }): React.JSX.Element {
  const { label, share, amount, color, icon, fill, onOpen } = item;
  return (
    <button type="button" className={styles.row} onClick={onOpen}>
      <IconChip color={color} icon={icon} solid />
      <RowFigures name={label} share={share} amount={amount} />
      <ShareBar color={color} fill={fill} />
    </button>
  );
}
