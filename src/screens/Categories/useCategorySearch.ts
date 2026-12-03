import { useNavigation } from '../../app/useNavigation';
import type { Category } from '../../domain/categories/Category';
import { periodChip } from '../../domain/search/periodChip';
import { searchActions } from '../../state/searchActions';

export function useCategorySearch(month: string): (category: Category) => void {
  const { selectTab } = useNavigation();
  return ({ id, name }) => {
    const categoryChip = { kind: 'category', id, label: name } as const;
    searchActions.replace([periodChip(`${month}-01`, true), categoryChip]);
    selectTab('browse');
  };
}
