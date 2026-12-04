import { useEffect } from 'react';
import { dropIfClosed } from './dropIfClosed';
import { openPlanScreens } from './openPlanScreens';

export function useDropBlankPlan(planId: string): void {
  useEffect(() => {
    openPlanScreens.set(planId, (openPlanScreens.get(planId) ?? 0) + 1);
    return () => {
      openPlanScreens.set(planId, (openPlanScreens.get(planId) ?? 1) - 1);
      dropIfClosed(planId);
    };
  }, [planId]);
}
