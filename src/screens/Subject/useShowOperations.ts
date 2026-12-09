import { useNavigation } from '../../app/useNavigation';
import type { SearchChip } from '../../domain/search/SearchChip';
import { searchActions } from '../../state/searchActions';

export function useShowOperations(chip: SearchChip): () => void {
  const { selectTab } = useNavigation();
  return () => {
    searchActions.replace([chip]);
    selectTab('browse');
  };
}
