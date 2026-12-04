import { findSamePlan } from '../../domain/plans/findSamePlan';
import { planFromOperation } from '../../domain/plans/planFromOperation';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { newPlanId } from '../../state/newPlanId';
import { plansState } from '../../state/plansState';
import { updatePlans } from '../../state/updatePlans';

export function addPlanFromOperation(record: OperationRecord): string {
  const plan = planFromOperation(record, newPlanId());
  const same = findSamePlan(plansState.get(), plan);
  if (same !== null) return same.id;
  updatePlans((plans) => [...plans, plan]);
  return plan.id;
}
