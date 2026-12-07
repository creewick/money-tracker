import { pickerKind } from '../../domain/categories/pickerKind';
import { useCategories } from '../../state/useCategories';
import { AddCategoryAction } from '../Browse/AddCategoryAction';
import type { RecordProps } from './RecordProps';

export function AddOperationCategory({ record }: RecordProps): React.JSX.Element {
  const pick = { currentId: record.categoryId, amount: record.operation.amount };
  return <AddCategoryAction kind={pickerKind(useCategories(), pick)} />;
}
