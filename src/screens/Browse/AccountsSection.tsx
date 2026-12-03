import { Section } from '../../ui/Section/Section';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { AccountTiles } from './AccountTiles';
import { StatementUpload } from './StatementUpload';

export function AccountsSection(): React.JSX.Element {
  return (
    <Section title="Счета">
      <TileGrid>
        <StatementUpload />
        <AccountTiles />
      </TileGrid>
    </Section>
  );
}
