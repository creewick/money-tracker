import { FormGroup } from '../../ui/Form/FormGroup';
import { PlanAmountField } from './PlanAmountField';
import { PlanMerchantField } from './PlanMerchantField';
import { PlanNameField } from './PlanNameField';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanMainFields(props: PlanSectionProps): React.JSX.Element {
  return (
    <FormGroup>
      <PlanNameField {...props} />
      <PlanMerchantField {...props} />
      <PlanAmountField {...props} />
    </FormGroup>
  );
}
