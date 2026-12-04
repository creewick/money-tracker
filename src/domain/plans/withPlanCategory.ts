import type { Category } from '../categories/Category';
import type { Plan } from './Plan';
import { planFlow } from './planFlow';

type Patch = Pick<Plan, 'amount' | 'categoryId'>;

export function withPlanCategory(plan: Pick<Plan, 'amount'>, category: Category): Patch {
  const sign = planFlow(category) === 'income' ? 1 : -1;
  return { categoryId: category.id, amount: Math.abs(plan.amount) * sign };
}
