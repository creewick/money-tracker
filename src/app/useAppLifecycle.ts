import { useEffect } from 'react';
import { loadAccountsState } from '../state/loadAccountsState';
import { loadCategoriesState } from '../state/loadCategoriesState';
import { loadLedgerState } from '../state/loadLedgerState';
import { useBackButton } from '../telegram/useBackButton';
import type { Navigation } from './Navigation';

export function useAppLifecycle(navigation: Navigation): void {
  useBackButton(navigation.screen === null ? null : navigation.back);
  useEffect(() => {
    void loadAccountsState().then(loadLedgerState);
    void loadCategoriesState();
  }, []);
}
