import type { IconName } from '../../ui/icons/IconName';
import type { PaletteColorId } from '../../domain/palette/PaletteColorId';

export type AmountEntry = {
  key: string;
  label: string;
  amount: number;
  color: PaletteColorId;
  icon: IconName;
  onOpen: () => void;
};

export type AmountItem = AmountEntry & { share: number; fill: number };
