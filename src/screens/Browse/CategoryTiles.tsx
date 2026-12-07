import type { Category } from '../../domain/categories/Category';
import type { CategoryKind } from '../../domain/categories/CategoryKind';
import type { IdMove } from '../../domain/ordering/IdMove';
import { ReorderList } from '../../ui/Reorder/ReorderList';
import { confirmAndDeleteCategory } from '../Category/confirmAndDeleteCategory';
import { CategoryTile } from './CategoryTile';
import { moveBrowsedCategory } from './moveBrowsedCategory';
import { useBrowsableCategories } from './useBrowsableCategories';

const render = (category: Category): React.JSX.Element => <CategoryTile category={category} />;

const remove = (category: Category): void => {
  void confirmAndDeleteCategory(category, () => undefined);
};

export function CategoryTiles({ kind }: { kind: CategoryKind }): React.JSX.Element {
  const items = useBrowsableCategories(kind);
  const move = (m: IdMove): void => {
    if (items.some(({ id }) => id === m.to)) moveBrowsedCategory(m);
  };
  return <ReorderList {...{ items, render }} onMove={move} onRemove={remove} />;
}
