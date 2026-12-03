import type { Account } from '../accounts/Account';
import type { Category } from '../categories/Category';
import type { MerchantSummary } from '../merchants/MerchantSummary';

export type HintSources = {
  dates: readonly string[];
  accounts: readonly Account[];
  categories: readonly Category[];
  merchants: readonly MerchantSummary[];
  categoryOf: (id: string) => Category;
};
