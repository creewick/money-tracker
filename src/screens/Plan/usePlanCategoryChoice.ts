import { nextCategoryId } from '../../domain/categories/nextCategoryId';
import { withPlanCategory } from '../../domain/plans/withPlanCategory';
import { useCategories } from '../../state/useCategories';
import { categoryLookup } from '../../ui/categoryLookup';
import type { PlanSectionProps } from './PlanSectionProps';

export function usePlanCategoryChoice({ plan, update }: PlanSectionProps): (id: string) => void {
  const lookup = categoryLookup(useCategories());
  return (id) => {
    update(withPlanCategory(plan, lookup(nextCategoryId(plan.categoryId, id))));
  };
}
