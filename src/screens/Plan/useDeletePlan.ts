import { useNavigation } from '../../app/useNavigation';
import type { Plan } from '../../domain/plans/Plan';
import { confirmAction } from '../../telegram/confirmAction';
import { removePlan } from './removePlan';

export function useDeletePlan(plan: Plan): () => void {
  const { back } = useNavigation();
  return () => {
    void confirmAction(`Удалить платёж «${plan.name}»?`).then((confirmed) => {
      if (confirmed) removePlan(plan, back);
    });
  };
}
