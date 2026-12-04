import { addDays } from '../dates/addDays';
import type { ForecastOperation } from '../forecast/ForecastOperation';
import { averagePaid } from './averagePaid';
import { findPlanPayment } from './findPlanPayment';
import type { Plan } from './Plan';
import { planOccurrences } from './planOccurrences';
import type { PlanPayment } from './PlanPayment';
import { PLAN_RULES } from './PLAN_RULES';
import type { ScheduledPlan } from './ScheduledPlan';

type Operations = readonly ForecastOperation[];
type Payments = Map<string, PlanPayment>;

export function schedulePlan(plan: Plan, ops: Operations, last: string): ScheduledPlan {
  const own = ops.filter((o) => o.merchantKey === plan.merchantKey);
  const span = { from: plan.date, to: addDays(last, PLAN_RULES.matchDays) };
  const payments: Payments = new Map();
  for (const date of planOccurrences(plan, span))
    record(payments, findPlanPayment(expected(plan, payments), date, own), date);
  const average = plan.averaged ? averagePaid(payments, last) : null;
  return { plan, amount: average ?? plan.amount, payments };
}

function expected(plan: Plan, payments: Payments): Plan {
  if (!plan.averaged || payments.size === 0) return plan;
  const sum = [...payments.values()].reduce((total, p) => total + p.amount, 0);
  return { ...plan, amount: sum / payments.size };
}

function record(payments: Payments, payment: PlanPayment | null, date: string): void {
  if (payment !== null) payments.set(date, payment);
}
