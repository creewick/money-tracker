import type { Plan } from '../../domain/plans/Plan';
import { DangerButton } from '../../ui/DangerButton/DangerButton';
import { useDeletePlan } from './useDeletePlan';

export function DeletePlanButton({ plan }: { plan: Plan }): React.JSX.Element {
  return <DangerButton title="Удалить платёж" onClick={useDeletePlan(plan)} />;
}
