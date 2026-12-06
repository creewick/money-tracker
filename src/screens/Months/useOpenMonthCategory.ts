import { useNavigation } from '../../app/useNavigation';
import type { Category } from '../../domain/categories/Category';
import { periodChip } from '../../domain/search/periodChip';

type Open = (category: Category) => void;

export function useOpenMonthCategory(month: string): Open {
  const { open } = useNavigation();
  return ({ id, name }) => {
    const category = { kind: 'category', id, label: name } as const;
    open({ name: 'search', chips: [periodChip(`${month}-01`, true), category] });
  };
}
