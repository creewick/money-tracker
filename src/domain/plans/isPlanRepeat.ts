import { PLAN_REPEATS } from './PLAN_REPEATS';
import type { PlanRepeat } from './PlanRepeat';

export function isPlanRepeat(value: string): value is PlanRepeat {
  return PLAN_REPEATS.some((repeat) => repeat === value);
}
