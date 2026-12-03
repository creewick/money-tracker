import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { useCategoryOf } from '../../state/useCategoryOf';
import { IconChip } from '../../ui/IconChip/IconChip';
import { TileText } from './TileText';
import { useSearchMerchant } from './useSearchMerchant';
import styles from '../../ui/Tile/Tile.module.css';

export function MerchantTile({ merchant }: { merchant: MerchantSummary }): React.JSX.Element {
  const { color, icon } = useCategoryOf(merchant.categoryId);
  const search = useSearchMerchant(merchant);
  return (
    <button type="button" className={styles.tile} onClick={search}>
      <IconChip color={color} icon={icon} />
      <TileText name={merchant.name} />
    </button>
  );
}
