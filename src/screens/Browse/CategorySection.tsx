import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { Section } from '../../ui/Section/Section';
import { TileGrid } from '../../ui/Tile/TileGrid';
import { AddCategoryAction } from './AddCategoryAction';
import { CategoryTiles } from './CategoryTiles';

type Props = { kind: CategoryKind; title: string };

export function CategorySection({ kind, title }: Props): React.JSX.Element {
  return (
    <Section title={title} action={<AddCategoryAction kind={kind} />}>
      <TileGrid>{<CategoryTiles kind={kind} />}</TileGrid>
    </Section>
  );
}
