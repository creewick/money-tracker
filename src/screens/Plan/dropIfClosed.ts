import { withoutBlankPlan } from '../../domain/plans/withoutBlankPlan';
import { updatePlans } from '../../state/updatePlans';
import { openPlanScreens } from './openPlanScreens';

/** Убирает незаполненный план, если его экран так и не открылся снова. */
export function dropIfClosed(planId: string): void {
  setTimeout(() => {
    if ((openPlanScreens.get(planId) ?? 0) > 0) return;
    updatePlans((plans) => withoutBlankPlan(plans, planId));
  }, 0);
}
