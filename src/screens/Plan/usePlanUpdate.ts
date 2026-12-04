import type { Plan } from '../../domain/plans/Plan';
import { updatePlans } from '../../state/updatePlans';

export function usePlanUpdate(planId: string): (patch: Partial<Plan>) => void {
  return (patch) => {
    updatePlans((plans) => plans.map((p) => (p.id === planId ? { ...p, ...patch } : p)));
  };
}
