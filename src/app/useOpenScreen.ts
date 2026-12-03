import type { Screen } from './Screen';
import { useNavigation } from './useNavigation';

export function useOpenScreen(screen: Screen): () => void {
  const { open } = useNavigation();
  return () => {
    open(screen);
  };
}
