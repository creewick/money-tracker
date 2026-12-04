import type { Plan } from './Plan';
import { PLAN_DEFAULTS } from './PLAN_DEFAULTS';

export function createPlan(id: string, today: string): Plan {
  return { ...PLAN_DEFAULTS, id, date: today };
}
