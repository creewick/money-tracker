import { FormGroup } from '../../ui/Form/FormGroup';
import { MerchantNameField } from './MerchantNameField';
import type { MerchantEditorProps } from './MerchantEditorProps';
import { MerchantTrendsField } from './MerchantTrendsField';

export function MerchantFields({ merchant, original }: MerchantEditorProps): React.JSX.Element {
  return (
    <FormGroup>
      <MerchantNameField merchant={merchant} original={original} />
      <MerchantTrendsField merchantKey={merchant.key} />
    </FormGroup>
  );
}
