import { FormGroup } from '../../ui/Form/FormGroup';
import { PlanDateField } from './PlanDateField';
import { PlanRepeatField } from './PlanRepeatField';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanScheduleFields(props: PlanSectionProps): React.JSX.Element {
  return (
    <FormGroup>
      {[<PlanRepeatField key="r" {...props} />, <PlanDateField key="d" {...props} />]}
    </FormGroup>
  );
}
