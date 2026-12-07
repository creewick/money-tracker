import type { HintSources } from '../../domain/search/HintSources';
import { useAccounts } from '../../state/useAccounts';
import { useCategories } from '../../state/useCategories';
import { useMerchants } from '../../state/useMerchants';
import { useOperationDates } from '../../state/useOperationDates';
import { categoryLookup } from '../../ui/categoryLookup';

export function useHintSources(): HintSources {
  const categories = useCategories();
  return {
    dates: useOperationDates(),
    accounts: useAccounts(),
    categories,
    merchants: useMerchants(),
    categoryOf: categoryLookup(categories),
  };
}
