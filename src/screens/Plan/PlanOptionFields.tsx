import { PlanAveragedField } from './PlanAveragedField';
import { PlanEarlierField } from './PlanEarlierField';
import { PlanFieldGroup } from './PlanFieldGroup';
import type { PlanSectionProps } from './PlanSectionProps';

const OPTIONS = [
  [
    PlanEarlierField,
    'Если дата выпадает на выходной, платёж ожидается в ближайший будний день до него',
  ],
  [
    PlanAveragedField,
    'Ищем в выписке платёж от этого продавца на выбранную дату по сумме (±25%) от предыдущих',
  ],
] as const;

export function PlanOptionFields(props: PlanSectionProps): React.JSX.Element {
  const groups = OPTIONS.map(([Field, hint]) => (
    <PlanFieldGroup key={Field.name} caption={hint}>
      <Field {...props} />
    </PlanFieldGroup>
  ));
  return <>{groups}</>;
}
