import { FormGroup } from '../../ui/Form/FormGroup';
import { SwitchField } from '../../ui/Form/SwitchField';
import { CategoryPickerRow } from './CategoryPickerRow';
import type { RecordProps } from './RecordProps';
import { useMerchantWide } from './useMerchantWide';

const FOR_MERCHANT = 'Для всех операций продавца';

export function CategoryGroup({ record }: RecordProps): React.JSX.Element {
  const [forMerchant, setForMerchant] = useMerchantWide(record);
  return (
    <FormGroup>
      <SwitchField label={FOR_MERCHANT} checked={forMerchant} onChange={setForMerchant} />
      <CategoryPickerRow record={record} forMerchant={forMerchant} />
    </FormGroup>
  );
}
