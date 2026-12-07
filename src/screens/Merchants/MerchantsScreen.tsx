import { sortMerchantsByName } from '../../domain/merchants/sortMerchantsByName';
import { useMerchants } from '../../state/useMerchants';
import { Page } from '../../ui/Page/Page';
import { EndlessMerchantTiles } from './EndlessMerchantTiles';

export function MerchantsScreen(): React.JSX.Element {
  const merchants = sortMerchantsByName(useMerchants());
  return (
    <Page title="Продавцы">
      <EndlessMerchantTiles merchants={merchants} />
    </Page>
  );
}
