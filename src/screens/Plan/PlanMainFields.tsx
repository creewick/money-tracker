import { FormGroup } from '../../ui/Form/FormGroup';
import { PlanAmountField } from './PlanAmountField';
import { PlanNameField } from './PlanNameField';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanMainFields(props: PlanSectionProps): React.JSX.Element {
  return (
    <FormGroup>
      <PlanNameField {...props} />
      <PlanAmountField {...props} />
    </FormGroup>
  );
}
