import { normalizeMerchant } from '../merchants/normalizeMerchant';
import type { Plan } from '../plans/Plan';
import { PLAN_DEFAULTS } from '../plans/PLAN_DEFAULTS';
import type { DemoPlannedRow } from './DemoPlannedRow';

export function demoPlan(month: string, row: DemoPlannedRow): Plan {
  const { name, categoryId, day, amount, merchant, type = 'buy' } = row;
  const date = `${month}-${String(day).padStart(2, '0')}`;
  const merchantKey = `${type}:${normalizeMerchant(merchant)}`;
  const id = `demo-${merchantKey}`;
  return { ...PLAN_DEFAULTS, id, name, categoryId, amount, date, merchantKey };
}
