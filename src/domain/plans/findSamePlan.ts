import type { Plan } from './Plan';

type Key = Pick<Plan, 'merchantKey' | 'amount' | 'date' | 'repeat'>;

export function findSamePlan(plans: readonly Plan[], plan: Key): Plan | null {
  const same = (p: Plan): boolean =>
    p.merchantKey === plan.merchantKey &&
    p.amount === plan.amount &&
    p.date === plan.date &&
    p.repeat === plan.repeat;
  return plans.find(same) ?? null;
}
