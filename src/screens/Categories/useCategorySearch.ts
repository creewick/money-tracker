import { useNavigation } from '../../app/useNavigation';
import type { Category } from '../../domain/categories/Category';
import { periodChip } from '../../domain/search/periodChip';

export function useCategorySearch(month: string): (category: Category) => void {
  const { open } = useNavigation();
  return ({ id, name }) => {
    const categoryChip = { kind: 'category', id, label: name } as const;
    open({ name: 'search', chips: [periodChip(`${month}-01`, true), categoryChip] });
  };
}
