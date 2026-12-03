import { useCallback, useState } from 'react';
import { hapticSelection } from '../telegram/hapticSelection';
import type { TabId } from './TabId';

type TabNavigation = { tab: TabId; selectTab: (tab: TabId) => void };

export function useTab(): TabNavigation {
  const [tab, setTab] = useState<TabId>('summary');
  const selectTab = useCallback((next: TabId) => {
    hapticSelection();
    setTab(next);
  }, []);
  return { tab, selectTab };
}
