import type { DebtBalance } from '../../domain/debts/DebtBalance';
import { findDebtPlan } from '../../domain/debts/findDebtPlan';
import type { Plan } from '../../domain/plans/Plan';
import { usePlans } from '../../state/usePlans';

export function useDebtPlan(debt: DebtBalance): Plan | null {
  return findDebtPlan(usePlans(), debt);
}
