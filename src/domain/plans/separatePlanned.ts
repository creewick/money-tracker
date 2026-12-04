import type { ForecastOperation } from '../forecast/ForecastOperation';
import { paidOtherWay } from './paidOtherWay';
import type { Plan } from './Plan';
import type { ScheduledPlan } from './ScheduledPlan';
import { schedulePlan } from './schedulePlan';

type Operations = readonly ForecastOperation[];
type Separated = { scheduled: ScheduledPlan[]; free: ForecastOperation[] };

export function separatePlanned(ops: Operations, plans: readonly Plan[], last: string): Separated {
  const scheduled = plans.map((plan) => schedulePlan(plan, ops, last));
  const keys = new Set(plans.map((plan) => plan.merchantKey).filter((key) => key !== ''));
  const otherWay = paidOtherWay(ops, scheduled);
  const free = ops.filter((o) => !keys.has(o.merchantKey) && !otherWay.has(o));
  return { scheduled, free };
}
