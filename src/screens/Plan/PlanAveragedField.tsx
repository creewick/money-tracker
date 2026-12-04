import { SwitchField } from '../../ui/Form/SwitchField';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanAveragedField({ plan, update }: PlanSectionProps): React.JSX.Element {
  const toggle = (averaged: boolean): void => {
    update({ averaged });
  };
  const label = 'Сумма меняется';
  return <SwitchField label={label} checked={plan.averaged} onChange={toggle} />;
}
