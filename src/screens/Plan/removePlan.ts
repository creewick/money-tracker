import type { Plan } from '../../domain/plans/Plan';
import { hideRecurring } from '../../state/hideRecurring';
import { updatePlans } from '../../state/updatePlans';
import { showToast } from '../../ui/Toast/showToast';

export function removePlan(plan: Plan, leave: () => void): void {
  leave();
  updatePlans((plans) => plans.filter((p) => p.id !== plan.id));
  hideRecurring(plan.merchantKey);
  showToast(`«${plan.name}» удалён`);
}
