import type { Category } from '../../../domain/categories/Category';
import { categoryLookup } from '../../../ui/categoryLookup';
import { IconChip } from '../../../ui/IconChip/IconChip';

type Props = { id: string; categories: readonly Category[] };

export function CategoryChip({ id, categories }: Props): React.JSX.Element {
  const { color, icon } = categoryLookup(categories)(id);
  return <IconChip color={color} icon={icon} solid />;
}
