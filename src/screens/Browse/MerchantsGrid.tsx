import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { MerchantTiles } from './MerchantTiles';
import { SHOWN_MERCHANTS } from './SHOWN_MERCHANTS';

export function MerchantsGrid({
  merchants,
}: {
  merchants: readonly MerchantSummary[];
}): React.JSX.Element {
  return <TileGrid>{<MerchantTiles merchants={merchants.slice(0, SHOWN_MERCHANTS)} />}</TileGrid>;
}
