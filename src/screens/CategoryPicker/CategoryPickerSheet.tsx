import { pickerKind } from '../../domain/categories/pickerKind';
import { useCategories } from '../../state/useCategories';
import { AddCategorySheet } from '../Browse/AddCategorySheet';

type Props = { currentId: string; amount: number; open: boolean; onClose: () => void };

export function CategoryPickerSheet({ open, onClose, ...pick }: Props): React.JSX.Element | null {
  const kind = pickerKind(useCategories(), pick);
  return open ? <AddCategorySheet kind={kind} onClose={onClose} /> : null;
}
