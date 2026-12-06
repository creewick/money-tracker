import { TileGrid } from '../../ui/Tile/TileGrid';
import { AccountTiles } from './AccountTiles';
import { StatementUploadSection } from './StatementUploadSection';

export function AccountsSection(): React.JSX.Element {
  return (
    <StatementUploadSection>
      <TileGrid>
        <AccountTiles />
      </TileGrid>
    </StatementUploadSection>
  );
}
