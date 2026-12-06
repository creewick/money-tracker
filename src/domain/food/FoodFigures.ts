import type { FoodSums } from './FoodSums';

export type FoodFigures = FoodSums & {
  total: number;
  share: number | null;
  usual: number | null;
};
