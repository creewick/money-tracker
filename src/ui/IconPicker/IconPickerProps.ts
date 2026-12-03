import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import type { IconName } from '../icons/IconName';

export type IconPickerProps<T extends IconName> = {
  icons: readonly T[];
  selected: T;
  color: PaletteColorId;
  onSelect: (icon: T) => void;
};
