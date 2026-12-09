import type { DebtBalance } from '../../domain/debts/DebtBalance';
import type { DebtSide } from '../../domain/debts/DebtSide';
import { planFromDebt } from '../../domain/debts/planFromDebt';
import { findSamePlan } from '../../domain/plans/findSamePlan';
import { localToday } from '../../state/localToday';
import { newPlanId } from '../../state/newPlanId';
import { plansState } from '../../state/plansState';
import { updatePlans } from '../../state/updatePlans';

export function addDebtPlan(debt: DebtBalance, side: DebtSide): string {
  const plan = planFromDebt({ debt, side }, { id: newPlanId(), today: localToday() });
  const same = findSamePlan(plansState.get(), plan);
  if (same !== null) return same.id;
  updatePlans((plans) => [...plans, plan]);
  return plan.id;
}
