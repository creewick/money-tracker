import { useOpenScreen } from '../../app/useOpenScreen';

export function useOpenAccount(accountId: string): () => void {
  return useOpenScreen({ name: 'account', accountId });
}
