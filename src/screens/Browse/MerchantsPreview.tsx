import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { AllMerchantsLink } from './AllMerchantsLink';
import { MerchantTiles } from './MerchantTiles';

const SHOWN_MERCHANTS = 10;

type Props = { merchants: readonly MerchantSummary[] };

export function MerchantsPreview({ merchants }: Props): React.JSX.Element {
  return (
    <TileGrid>
      <MerchantTiles merchants={merchants.slice(0, SHOWN_MERCHANTS)} />
      {merchants.length > SHOWN_MERCHANTS ? <AllMerchantsLink /> : null}
    </TileGrid>
  );
}
