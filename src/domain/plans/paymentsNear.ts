import { addDays } from '../dates/addDays';
import type { ForecastOperation } from '../forecast/ForecastOperation';
import type { Plan } from './Plan';
import { PLAN_RULES } from './PLAN_RULES';

type Operations = readonly ForecastOperation[];

export function paymentsNear(plan: Plan, date: string, ops: Operations): ForecastOperation[] {
  if (plan.merchantKey === '' || plan.amount === 0) return [];
  const from = addDays(date, -PLAN_RULES.matchDays);
  const to = addDays(date, PLAN_RULES.matchDays);
  const own = ops.filter((o) => o.merchantKey === plan.merchantKey);
  const sameWay = own.filter((o) => Math.sign(o.amount) === Math.sign(plan.amount));
  return sameWay.filter((o) => o.date >= from && o.date <= to);
}
