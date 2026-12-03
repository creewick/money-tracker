import { useState } from 'react';
import { FormGroup } from '../../ui/Form/FormGroup';
import { SwitchField } from '../../ui/Form/SwitchField';
import { CategoryPickerRow } from './CategoryPickerRow';
import type { RecordProps } from './RecordProps';

const FOR_MERCHANT = 'Для всех операций продавца';

export function CategoryGroup({ record }: RecordProps): React.JSX.Element {
  const [forMerchant, setForMerchant] = useState(false);
  return (
    <FormGroup>
      <SwitchField label={FOR_MERCHANT} checked={forMerchant} onChange={setForMerchant} />
      <CategoryPickerRow record={record} forMerchant={forMerchant} />
    </FormGroup>
  );
}
