import { nextPlanDate } from './nextPlanDate';
import type { Plan } from './Plan';

export type PlanWithNext = { plan: Plan; next: string };

/** Планы с датой ближайшего платежа, от ближайшего к дальнему. */
export function plansByNextDate(plans: readonly Plan[], today: string): PlanWithNext[] {
  const dated = plans.map((plan) => ({ plan, next: nextPlanDate(plan, today) }));
  return dated.sort((a, b) => a.next.localeCompare(b.next));
}
