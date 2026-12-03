import { useEffect } from 'react';
import { loadAccountsState } from '../state/loadAccountsState';
import { useBackButton } from '../telegram/useBackButton';
import type { Navigation } from './Navigation';

export function useAppLifecycle(navigation: Navigation): void {
  useBackButton(navigation.screen === null ? null : navigation.back);
  useEffect(() => {
    void loadAccountsState();
  }, []);
}
