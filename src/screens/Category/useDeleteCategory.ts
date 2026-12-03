import { useNavigation } from '../../app/useNavigation';
import type { Category } from '../../domain/categories/Category';
import { confirmAndDeleteCategory } from './confirmAndDeleteCategory';

export function useDeleteCategory(category: Category): () => void {
  const { back } = useNavigation();
  return () => {
    void confirmAndDeleteCategory(category, back);
  };
}
