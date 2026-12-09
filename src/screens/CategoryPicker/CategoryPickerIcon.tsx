import { useCategoryOf } from '../../state/useCategoryOf';
import { IconChip } from '../../ui/IconChip/IconChip';

export function CategoryPickerIcon({
  id,
  selected,
}: {
  id: string;
  selected: boolean;
}): React.JSX.Element {
  const { color, icon } = useCategoryOf(id);
  return <IconChip color={color} icon={icon} solid={selected} />;
}
