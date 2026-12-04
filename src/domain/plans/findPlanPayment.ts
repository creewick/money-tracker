import type { ForecastOperation } from '../forecast/ForecastOperation';
import { roundMoney } from '../money/roundMoney';
import { amountGap } from '../forecast/amountGap';
import { matchPlanPayment } from './matchPlanPayment';
import type { Plan } from './Plan';
import type { PlanPayment } from './PlanPayment';
import { PLAN_RULES } from './PLAN_RULES';
import { paymentsNear } from './paymentsNear';

type Operations = readonly ForecastOperation[];

export function findPlanPayment(plan: Plan, date: string, ops: Operations): PlanPayment | null {
  const near = paymentsNear(plan, date, ops);
  const sum = roundMoney(near.reduce((total, o) => total + o.amount, 0));
  const split =
    plan.averaged && near.length > 1 && amountGap(plan.amount, sum) <= PLAN_RULES.amountTolerance;
  const latest = near.at(-1);
  if (split && latest !== undefined) return { date: latest.date, amount: sum };
  const match = matchPlanPayment(plan, date, ops);
  return match === null ? null : { date: match.date, amount: match.amount };
}
