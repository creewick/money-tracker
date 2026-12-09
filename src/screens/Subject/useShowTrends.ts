import { useOpenScreen } from '../../app/useOpenScreen';

export function useShowTrends(subject: string): () => void {
  return useOpenScreen({ name: 'subjectTrends', subject });
}
