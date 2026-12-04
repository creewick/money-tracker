import { addDays } from '../dates/addDays';
import type { Plan } from './Plan';
import { planOccurrences } from './planOccurrences';

const LOOK_AHEAD_DAYS = 400;

/** Дата ближайшего платежа по плану начиная с `today`; у прошедшего разового — его дата. */
export function nextPlanDate(plan: Plan, today: string): string {
  const span = { from: today, to: addDays(today, LOOK_AHEAD_DAYS) };
  return planOccurrences(plan, span)[0] ?? plan.date;
}
