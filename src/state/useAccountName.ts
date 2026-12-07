import { useAccounts } from './useAccounts';

export function useAccountName(accountId: string): string {
  const accounts = useAccounts();
  return accounts.find((account) => account.id === accountId)?.name ?? '';
}
