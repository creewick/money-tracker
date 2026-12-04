import { TextField } from '../../ui/Form/TextField';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanNameField({ plan, update }: PlanSectionProps): React.JSX.Element {
  const rename = (name: string): void => {
    update({ name });
  };
  return <TextField label="Название" value={plan.name} onChange={rename} />;
}
