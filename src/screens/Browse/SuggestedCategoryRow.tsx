import type { Category } from '../../domain/categories/Category';
import { bringBackCategory } from '../../state/bringBackCategory';
import { IconChip } from '../../ui/IconChip/IconChip';
import { ListRow } from '../../ui/ListRow/ListRow';

type Props = { category: Category; onDone: () => void };

export function SuggestedCategoryRow({ category, onDone }: Props): React.JSX.Element {
  const restore = (): void => {
    bringBackCategory(category);
    onDone();
  };
  const icon = <IconChip color={category.color} icon={category.icon} />;
  return <ListRow icon={icon} title={category.name} onClick={restore} />;
}
