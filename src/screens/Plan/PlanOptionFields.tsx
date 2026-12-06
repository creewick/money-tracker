import { PlanAveragedField } from './PlanAveragedField';
import { PlanFieldGroup } from './PlanFieldGroup';
import type { PlanSectionProps } from './PlanSectionProps';
import { PlanWorkdayFields } from './PlanWorkdayFields';
import { workdayHint } from './workdayHint';

const OPTIONS = [
  [PlanWorkdayFields, workdayHint],
  [
    PlanAveragedField,
    () => 'Ищем в выписке платёж от этого продавца на выбранную дату по сумме (±25%) от предыдущих',
  ],
] as const;

export function PlanOptionFields(props: PlanSectionProps): React.JSX.Element {
  const groups = OPTIONS.map(([Field, hint]) => (
    <PlanFieldGroup key={Field.name} caption={hint(props.plan)}>
      <Field {...props} />
    </PlanFieldGroup>
  ));
  return <>{groups}</>;
}
