import { AddButton } from '../../ui/AddButton/AddButton';
import { useNewPlan } from './useNewPlan';

export function NewPlanButton(): React.JSX.Element {
  return <AddButton label="Новый платёж" onClick={useNewPlan()} />;
}
