import type { ForecastOperation } from '../forecast/ForecastOperation';
import { amountGap } from '../forecast/amountGap';
import type { Plan } from './Plan';
import { PLAN_RULES } from './PLAN_RULES';
import { paymentsNear } from './paymentsNear';

type Operations = readonly ForecastOperation[];
type Best = ForecastOperation | null;

export function matchPlanPayment(plan: Plan, date: string, ops: Operations): Best {
  const gap = (o: ForecastOperation): number => amountGap(plan.amount, o.amount);
  const fitting = paymentsNear(plan, date, ops).filter((o) => gap(o) <= PLAN_RULES.amountTolerance);
  return fitting.reduce<Best>((a, b) => (a === null || gap(b) < gap(a) ? b : a), null);
}
