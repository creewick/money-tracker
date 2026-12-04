import { FormGroup } from '../../ui/Form/FormGroup';
import { PlanMerchantField } from './PlanMerchantField';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanMatchFields(props: PlanSectionProps): React.JSX.Element {
  return <FormGroup>{<PlanMerchantField {...props} />}</FormGroup>;
}
