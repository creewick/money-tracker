import type { Navigation } from './Navigation';
import { useAppLifecycle } from './useAppLifecycle';
import { useNavigationState } from './useNavigationState';

export function useAppNavigation(): Navigation {
  const navigation = useNavigationState();
  useAppLifecycle(navigation);
  return navigation;
}
