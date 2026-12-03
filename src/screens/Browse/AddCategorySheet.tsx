import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { Sheet } from '../../ui/Sheet/Sheet';
import { CreateCategoryGroup } from './CreateCategoryGroup';
import { SuggestedCategories } from './SuggestedCategories';

type Props = { kind: CategoryKind; onClose: () => void };

export function AddCategorySheet({ kind, onClose }: Props): React.JSX.Element {
  return (
    <Sheet title="Добавить категорию" onClose={onClose}>
      <SuggestedCategories kind={kind} onDone={onClose} />
      <CreateCategoryGroup kind={kind} onDone={onClose} />
    </Sheet>
  );
}
