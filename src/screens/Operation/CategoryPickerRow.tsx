import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useCategoryOf } from '../../state/useCategoryOf';
import { StackedPickerField } from '../../ui/Form/StackedPickerField';
import { CategoryWheel } from './CategoryWheel';

type Props = { record: OperationRecord; forMerchant: boolean };

export function CategoryPickerRow({ record, forMerchant }: Props): React.JSX.Element {
  const { name } = useCategoryOf(record.categoryId);
  return (
    <StackedPickerField label={name}>
      {<CategoryWheel record={record} forMerchant={forMerchant} />}
    </StackedPickerField>
  );
}
