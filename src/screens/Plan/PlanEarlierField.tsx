import { SwitchField } from '../../ui/Form/SwitchField';
import type { PlanFieldProps } from './PlanFieldProps';

export function PlanEarlierField({ plan, update, onInfo }: PlanFieldProps): React.JSX.Element {
  const toggle = (earlierOnDayOff: boolean): void => {
    update({ earlierOnDayOff });
  };
  const field = { label: 'В будний день', checked: plan.earlierOnDayOff, onChange: toggle };
  return <SwitchField {...field} onInfo={onInfo} />;
}
