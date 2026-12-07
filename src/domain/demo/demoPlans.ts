import { lastMonths } from '../dates/lastMonths';
import { monthOf } from '../dates/monthOf';
import type { Plan } from '../plans/Plan';
import { DEMO_MONEY } from './DEMO_MONEY';
import { DEMO_PLANNED_ROWS } from './DEMO_PLANNED_ROWS';
import { demoPlan } from './demoPlan';

export function demoPlans(today: string): Plan[] {
  const first = lastMonths(monthOf(today), DEMO_MONEY.months)[0] ?? monthOf(today);
  return DEMO_PLANNED_ROWS.map((row) => demoPlan(first, row));
}
