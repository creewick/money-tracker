import { FormGroup } from '../../ui/Form/FormGroup';
import { PlanCategoryPicker } from './PlanCategoryPicker';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanCategorySection(props: PlanSectionProps): React.JSX.Element {
  return <FormGroup>{<PlanCategoryPicker {...props} />}</FormGroup>;
}
