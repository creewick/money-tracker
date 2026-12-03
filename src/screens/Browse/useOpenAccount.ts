import { useNavigation } from '../../app/useNavigation';

export function useOpenAccount(accountId: string): () => void {
  const { open } = useNavigation();
  return () => {
    open({ name: 'account', accountId });
  };
}
