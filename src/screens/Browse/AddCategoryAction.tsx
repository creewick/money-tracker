import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { AddButton } from '../../ui/AddButton/AddButton';
import { useSwitch } from '../../ui/useSwitch';
import { AddCategorySheet } from './AddCategorySheet';

export function AddCategoryAction({ kind }: { kind: CategoryKind }): React.JSX.Element {
  const sheet = useSwitch();
  return (
    <>
      <AddButton label="Добавить категорию" onClick={sheet.show} />
      {sheet.on ? <AddCategorySheet kind={kind} onClose={sheet.hide} /> : null}
    </>
  );
}
