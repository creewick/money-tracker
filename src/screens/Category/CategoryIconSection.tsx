import { ICON_NAMES } from '../../ui/icons/ICON_NAMES';
import type { IconName } from '../../ui/icons/IconName';
import { IconPicker } from '../../ui/IconPicker/IconPicker';
import { StackedPickerField } from '../../ui/Form/StackedPickerField';
import type { CategorySectionProps } from './CategorySectionProps';

export function CategoryIconSection({ category, update }: CategorySectionProps): React.JSX.Element {
  const onSelect = (icon: IconName): void => {
    update({ icon });
  };
  const picker = { icons: ICON_NAMES, selected: category.icon, color: category.color, onSelect };
  return <StackedPickerField label="Иконка">{<IconPicker {...picker} />}</StackedPickerField>;
}
