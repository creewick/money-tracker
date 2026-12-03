import { useMerchants } from '../../state/useMerchants';
import { Page } from '../../ui/Page/Page';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { MerchantTiles } from '../Browse/MerchantTiles';

export function MerchantsScreen(): React.JSX.Element {
  return (
    <Page title="Продавцы">
      <TileGrid>{<MerchantTiles merchants={useMerchants()} />}</TileGrid>
    </Page>
  );
}
