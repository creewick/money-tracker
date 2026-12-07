import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { useRevealMore } from '../../ui/OperationList/useRevealMore';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { MerchantTiles } from '../Browse/MerchantTiles';

type Props = { merchants: readonly MerchantSummary[] };

export function EndlessMerchantTiles({ merchants }: Props): React.JSX.Element {
  const { limit, sentinel } = useRevealMore();
  const shown = <MerchantTiles merchants={merchants.slice(0, limit)} />;
  const grid = <TileGrid key="grid">{shown}</TileGrid>;
  const more = limit < merchants.length && <div key={limit} ref={sentinel} aria-hidden="true" />;
  return <>{[grid, more]}</>;
}
