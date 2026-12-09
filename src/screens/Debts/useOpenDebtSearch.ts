import { useNavigation } from '../../app/useNavigation';
import type { DebtBalance } from '../../domain/debts/DebtBalance';
import { DEBT_CATEGORY_ID } from '../../domain/debts/DEBT_CATEGORY_ID';
import { debtSearchChips } from '../../domain/debts/debtSearchChips';
import { useCategories } from '../../state/useCategories';
import { categoryLookup } from '../../ui/categoryLookup';

export function useOpenDebtSearch(debt: DebtBalance): () => void {
  const { open } = useNavigation();
  const categoryName = categoryLookup(useCategories())(DEBT_CATEGORY_ID).name;
  return () => {
    open({ name: 'search', chips: debtSearchChips(debt, categoryName) });
  };
}
