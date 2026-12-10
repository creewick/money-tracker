import { CategoryGrid } from '../CategoryGrid/CategoryGrid';
import type { IconName } from '../icons/IconName';
import type { IconPickerProps } from './IconPickerProps';
import { pickIcon } from './pickIcon';
import { renderIcon } from './renderIcon';

export function IconPicker<T extends IconName>(props: IconPickerProps<T>): React.JSX.Element {
  const { icons, selected, onSelect, color } = props;
  const grid = { items: icons, selected, label: String, render: renderIcon(icons, color) };
  return <CategoryGrid {...grid} onSelect={pickIcon(icons, onSelect)} />;
}
