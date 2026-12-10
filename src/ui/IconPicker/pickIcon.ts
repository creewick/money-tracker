import type { IconName } from '../icons/IconName';
import { iconOf } from './iconOf';

export function pickIcon<T extends IconName>(
  icons: readonly T[],
  onSelect: (icon: T) => void,
): (id: string) => void {
  return (id) => {
    const icon = iconOf(icons, id);
    if (icon !== undefined) onSelect(icon);
  };
}
