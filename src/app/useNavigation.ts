import { use } from 'react';
import type { Navigation } from './Navigation';
import { NavigationContext } from './NavigationContext';

export function useNavigation(): Navigation {
  const navigation = use(NavigationContext);
  if (navigation === null) throw new Error('useNavigation вне NavigationContext');
  return navigation;
}
