import type { IconName } from '../../ui/icons/IconName';
import type { PaletteColorId } from '../palette/PaletteColorId';
import type { CategoryKind } from './CategoryKind';

export type Category = {
  id: string;
  name: string;
  kind: CategoryKind;
  color: PaletteColorId;
  icon: IconName;
  required: boolean;
  builtin: boolean;
  showInTrends?: boolean;
};
