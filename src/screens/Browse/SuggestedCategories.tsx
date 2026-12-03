import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { useDeletedBuiltinCategories } from '../../state/useDeletedBuiltinCategories';
import { SheetCaption } from '../../ui/Sheet/SheetCaption';
import { SheetGroup } from '../../ui/Sheet/SheetGroup';
import { SuggestedList } from './SuggestedList';

type Props = { kind: CategoryKind; onDone: () => void };

export function SuggestedCategories({ kind, onDone }: Props): React.JSX.Element | null {
  const deleted = useDeletedBuiltinCategories(kind);
  if (deleted.length === 0) return null;
  return (
    <SheetGroup>
      <SheetCaption>Предлагаемые категории</SheetCaption>
      <SuggestedList categories={deleted} onDone={onDone} />
    </SheetGroup>
  );
}
