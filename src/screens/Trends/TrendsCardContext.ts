import type { Screen } from '../../app/Screen';
import type { Category } from '../../domain/categories/Category';
import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';

export type TrendsCardContext = {
  categories: readonly Category[];
  merchants: readonly MerchantSummary[];
  open: (screen: Screen) => void;
};
