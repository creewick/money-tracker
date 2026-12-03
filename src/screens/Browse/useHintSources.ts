import type { HintSources } from '../../domain/search/HintSources';
import { accountsState } from '../../state/accountsState';
import { useCategories } from '../../state/useCategories';
import { useMerchants } from '../../state/useMerchants';
import { useOperationDates } from '../../state/useOperationDates';
import { useValueStore } from '../../state/useValueStore';
import { categoryLookup } from '../../ui/categoryLookup';

export function useHintSources(): HintSources {
  const categories = useCategories();
  return {
    dates: useOperationDates(),
    accounts: useValueStore(accountsState),
    categories,
    merchants: useMerchants(),
    categoryOf: categoryLookup(categories),
  };
}
