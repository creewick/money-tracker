import { SwitchField } from '../../ui/Form/SwitchField';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanEarlierField({ plan, update }: PlanSectionProps): React.JSX.Element {
  const toggle = (earlierOnDayOff: boolean): void => {
    update({ earlierOnDayOff });
  };
  const label = 'В будний день';
  return <SwitchField label={label} checked={plan.earlierOnDayOff} onChange={toggle} />;
}
