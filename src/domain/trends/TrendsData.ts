import type { BigPurchase } from './BigPurchase';
import type { Trend } from './Trend';

export type TrendsData = {
  month: string;
  big: BigPurchase | null;
  trends: readonly Trend[];
  all: readonly Trend[];
};
