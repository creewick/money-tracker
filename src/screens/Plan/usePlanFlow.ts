import type { FlowKind } from '../../domain/forecast/FlowKind';
import type { Plan } from '../../domain/plans/Plan';
import { planFlow } from '../../domain/plans/planFlow';
import { useCategoryOf } from '../../state/useCategoryOf';

export function usePlanFlow(plan: Plan): FlowKind {
  return planFlow(useCategoryOf(plan.categoryId));
}
