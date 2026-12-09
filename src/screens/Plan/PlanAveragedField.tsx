import { SwitchField } from '../../ui/Form/SwitchField';
import type { PlanFieldProps } from './PlanFieldProps';

export function PlanAveragedField({ plan, update, onInfo }: PlanFieldProps): React.JSX.Element {
  const toggle = (averaged: boolean): void => {
    update({ averaged });
  };
  const field = { label: 'Сумма меняется', checked: plan.averaged, onChange: toggle };
  return <SwitchField {...field} onInfo={onInfo} />;
}
