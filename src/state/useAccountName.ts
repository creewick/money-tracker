import { accountsState } from './accountsState';
import { useValueStore } from './useValueStore';

export function useAccountName(accountId: string): string {
  const accounts = useValueStore(accountsState);
  return accounts.find((account) => account.id === accountId)?.name ?? '';
}
