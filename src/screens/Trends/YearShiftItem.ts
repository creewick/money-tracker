import type { SearchChip } from '../../domain/search/SearchChip';
import type { TrendLook } from './TrendLook';

export type YearShiftItem = {
  id: string;
  name: string;
  now: number;
  before: number;
  look: TrendLook;
  chip: SearchChip;
};
