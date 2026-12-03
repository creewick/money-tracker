import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { CategoryTile } from './CategoryTile';
import { useBrowsableCategories } from './useBrowsableCategories';

export function CategoryTiles({ kind }: { kind: CategoryKind }): React.JSX.Element {
  return (
    <>
      {useBrowsableCategories(kind).map((category) => (
        <CategoryTile key={category.id} category={category} />
      ))}
    </>
  );
}
