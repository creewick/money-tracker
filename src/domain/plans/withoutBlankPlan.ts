import type { Plan } from './Plan';

export function withoutBlankPlan(plans: readonly Plan[], planId: string): readonly Plan[] {
  const blank = (p: Plan): boolean => p.id === planId && p.name === '' && p.amount === 0;
  return plans.some(blank) ? plans.filter((p) => !blank(p)) : plans;
}
