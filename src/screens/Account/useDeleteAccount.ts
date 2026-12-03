import { useNavigation } from '../../app/useNavigation';
import type { Account } from '../../domain/accounts/Account';
import { confirmAndDeleteAccount } from './confirmAndDeleteAccount';

export function useDeleteAccount(account: Account): () => void {
  const { back } = useNavigation();
  return () => {
    void confirmAndDeleteAccount(account, back);
  };
}
