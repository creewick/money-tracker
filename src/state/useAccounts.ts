import type { Account } from '../domain/accounts/Account';
import { accountsState } from './accountsState';
import { useDemoLedger } from './useDemoLedger';
import { useValueStore } from './useValueStore';

export function useAccounts(): readonly Account[] {
  const accounts = useValueStore(accountsState);
  return useDemoLedger()?.accounts ?? accounts;
}
