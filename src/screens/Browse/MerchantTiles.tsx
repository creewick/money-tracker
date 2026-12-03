import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { MerchantTile } from './MerchantTile';

type Props = { merchants: readonly MerchantSummary[] };

export function MerchantTiles({ merchants }: Props): React.JSX.Element {
  return (
    <>
      {merchants.map((merchant) => (
        <MerchantTile key={merchant.key} merchant={merchant} />
      ))}
    </>
  );
}
