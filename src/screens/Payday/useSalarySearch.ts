import { useNavigation } from '../../app/useNavigation';
import { PAYDAY_RULES } from '../../domain/payday/PAYDAY_RULES';
import { useCategories } from '../../state/useCategories';
import { categoryLookup } from '../../ui/categoryLookup';

const SALARY_CATEGORIES = [PAYDAY_RULES.salaryCategoryId, PAYDAY_RULES.bonusCategoryId];

export function useSalarySearch(): () => void {
  const { open } = useNavigation();
  const lookup = categoryLookup(useCategories());
  const chips = SALARY_CATEGORIES.map(
    (id) => ({ kind: 'category', id, label: lookup(id).name }) as const,
  );
  return () => {
    open({ name: 'search', chips });
  };
}
