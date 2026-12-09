import type { Plan } from '../plans/Plan';
import { DEBT_CATEGORY_ID } from './DEBT_CATEGORY_ID';
import type { DebtBalance } from './DebtBalance';

export function findDebtPlan(plans: readonly Plan[], debt: DebtBalance): Plan | null {
  const planned = ({ categoryId, merchantKey }: Plan): boolean =>
    categoryId === DEBT_CATEGORY_ID && debt.merchantKeys.includes(merchantKey);
  return plans.find(planned) ?? null;
}
