import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { IconChip } from '../IconChip/IconChip';
import type { IconName } from '../icons/IconName';
import { iconOf } from './iconOf';

export function renderIcon(
  icons: readonly IconName[],
  color: PaletteColorId,
): (id: string, selected: boolean) => React.JSX.Element | null {
  return (id, selected) => {
    const icon = iconOf(icons, id);
    return icon === undefined ? null : <IconChip color={color} icon={icon} solid={selected} />;
  };
}
