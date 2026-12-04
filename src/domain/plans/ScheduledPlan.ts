import type { Plan } from './Plan';
import type { PlanPayment } from './PlanPayment';

export type ScheduledPlan = {
  plan: Plan;
  amount: number;
  payments: ReadonlyMap<string, PlanPayment>;
};
