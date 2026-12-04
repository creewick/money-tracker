import { useEffect } from 'react';
import { withoutBlankPlan } from '../../domain/plans/withoutBlankPlan';
import { updatePlans } from '../../state/updatePlans';

export function useDropBlankPlan(planId: string): void {
  useEffect(() => {
    const drop = (): void => {
      updatePlans((plans) => withoutBlankPlan(plans, planId));
    };
    return drop;
  }, [planId]);
}
