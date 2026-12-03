import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { FormGroup } from '../../ui/Form/FormGroup';
import { ListRow } from '../../ui/ListRow/ListRow';
import { SheetGroup } from '../../ui/Sheet/SheetGroup';
import { useCreateCategory } from './useCreateCategory';

type Props = { kind: CategoryKind; onDone: () => void };

export function CreateCategoryGroup({ kind, onDone }: Props): React.JSX.Element {
  const create = useCreateCategory(kind, onDone);
  return (
    <SheetGroup>
      <FormGroup>
        {<ListRow title="Создать новую категорию" tone="accent" onClick={create} />}
      </FormGroup>
    </SheetGroup>
  );
}
