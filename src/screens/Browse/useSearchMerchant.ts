import { useNavigation } from '../../app/useNavigation';
import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { searchActions } from '../../state/searchActions';

export function useSearchMerchant({ key, name }: MerchantSummary): () => void {
  const { selectTab } = useNavigation();
  return () => {
    searchActions.replace([{ kind: 'merchant', id: key, label: name }]);
    selectTab('browse');
  };
}
