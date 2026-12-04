import { isPlanRepeat } from '../../domain/plans/isPlanRepeat';
import { SelectField } from '../../ui/Form/SelectField';
import type { PlanSectionProps } from './PlanSectionProps';
import { REPEAT_OPTIONS } from './REPEAT_OPTIONS';

export function PlanRepeatField({ plan, update }: PlanSectionProps): React.JSX.Element {
  const change = (repeat: string): void => {
    if (isPlanRepeat(repeat)) update({ repeat });
  };
  return (
    <SelectField label="Повтор" value={plan.repeat} options={REPEAT_OPTIONS} onChange={change} />
  );
}
