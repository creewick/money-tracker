import { useOpenScreen } from '../../app/useOpenScreen';
import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { useCategoryOf } from '../../state/useCategoryOf';
import { IconChip } from '../../ui/IconChip/IconChip';
import { TileText } from './TileText';
import styles from '../../ui/Tile/Tile.module.css';

export function MerchantTile({ merchant }: { merchant: MerchantSummary }): React.JSX.Element {
  const { color, icon } = useCategoryOf(merchant.categoryId);
  const open = useOpenScreen({ name: 'merchant', merchantKey: merchant.key });
  return (
    <button type="button" className={styles.tile} onClick={open}>
      <IconChip color={color} icon={icon} />
      <TileText name={merchant.name} />
    </button>
  );
}
