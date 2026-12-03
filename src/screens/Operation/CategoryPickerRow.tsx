import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useCategoryOf } from '../../state/useCategoryOf';
import { PickerField } from '../../ui/Form/PickerField';
import { CategoryWheel } from './CategoryWheel';

type Props = { record: OperationRecord; forMerchant: boolean };

export function CategoryPickerRow({ record, forMerchant }: Props): React.JSX.Element {
  const { name } = useCategoryOf(record.categoryId);
  return (
    <PickerField label={name}>
      {<CategoryWheel record={record} forMerchant={forMerchant} />}
    </PickerField>
  );
}
