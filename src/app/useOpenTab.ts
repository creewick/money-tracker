import type { TabId } from './TabId';
import { useNavigation } from './useNavigation';

export function useOpenTab(tab: TabId): () => void {
  const { selectTab } = useNavigation();
  return () => {
    selectTab(tab);
  };
}
