import { useNavigation } from '../../app/useNavigation';
import { createPlan } from '../../domain/plans/createPlan';
import { localToday } from '../../state/localToday';
import { newPlanId } from '../../state/newPlanId';
import { updatePlans } from '../../state/updatePlans';

export function useNewPlan(): () => void {
  const { open } = useNavigation();
  return () => {
    const id = newPlanId();
    updatePlans((plans) => [...plans, createPlan(id, localToday())]);
    open({ name: 'plan', planId: id });
  };
}
