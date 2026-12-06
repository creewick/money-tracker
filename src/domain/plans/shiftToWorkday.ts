import { nextWorkday } from './nextWorkday';
import type { Plan } from './Plan';
import { previousWorkday } from './previousWorkday';

export function shiftToWorkday(plan: Pick<Plan, 'laterOnDayOff'>, date: string): string {
  return plan.laterOnDayOff ? nextWorkday(date) : previousWorkday(date);
}
