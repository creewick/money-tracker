import type { HintGroup } from '../../domain/search/HintGroup';
import type { SearchChip } from '../../domain/search/SearchChip';
import { Section } from '../../ui/Section/Section';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { HintTile } from './HintTile';

type Props = { group: HintGroup; onAdd: (chip: SearchChip) => void };

export function HintSection({ group, onAdd }: Props): React.JSX.Element {
  const tiles = group.hints.map((hint) => (
    <HintTile key={hint.chip.id} hint={hint} onAdd={onAdd} />
  ));
  return (
    <Section title={group.title}>
      <TileGrid>{tiles}</TileGrid>
    </Section>
  );
}
