import type { HintGroup } from '../../domain/search/HintGroup';
import { Section } from '../../ui/Section/Section';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { HintTile } from './HintTile';

export function HintSection({ group }: { group: HintGroup }): React.JSX.Element {
  const tiles = group.hints.map((hint) => <HintTile key={hint.chip.id} hint={hint} />);
  return (
    <Section title={group.title}>
      <TileGrid>{tiles}</TileGrid>
    </Section>
  );
}
