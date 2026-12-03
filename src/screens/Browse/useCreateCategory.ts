import { useNavigation } from '../../app/useNavigation';
import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { newCategory } from '../../state/newCategory';

export function useCreateCategory(kind: CategoryKind, onDone: () => void): () => void {
  const { open } = useNavigation();
  return () => {
    onDone();
    open({ name: 'category', categoryId: newCategory(kind) });
  };
}
