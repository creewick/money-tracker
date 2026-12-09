import { useNavigation } from '../../app/useNavigation';
import { useCategories } from '../../state/useCategories';
import { useMerchants } from '../../state/useMerchants';
import type { TrendsCardContext } from './TrendsCardContext';

export function useTrendsCardContext(): TrendsCardContext {
  const categories = useCategories();
  const merchants = useMerchants();
  const { open } = useNavigation();
  return { categories, merchants, open };
}
