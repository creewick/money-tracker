import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useCategoryOf } from '../../state/useCategoryOf';
import { categoryLabel } from '../../ui/categoryLabel';
import { StackedPickerField } from '../../ui/Form/StackedPickerField';
import { CategoryPickerGrid } from '../CategoryPicker/CategoryPickerGrid';
import { useCategoryChoice } from './useCategoryChoice';

type Props = { record: OperationRecord; forMerchant: boolean };

export function CategoryPickerRow({ record, forMerchant }: Props): React.JSX.Element {
  const label = categoryLabel(useCategoryOf(record.categoryId).name);
  const grid = { currentId: record.categoryId, amount: record.operation.amount };
  const onSelect = useCategoryChoice(record, forMerchant);
  return (
    <StackedPickerField label={label}>
      <CategoryPickerGrid {...grid} onSelect={onSelect} />
    </StackedPickerField>
  );
}
