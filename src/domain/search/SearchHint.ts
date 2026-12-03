import type { PaletteColorId } from '../palette/PaletteColorId';
import type { IconName } from '../../ui/icons/IconName';
import type { SearchChip } from './SearchChip';

export type SearchHint = { chip: SearchChip; color: PaletteColorId; icon: IconName; sub?: string };
