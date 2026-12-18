import type { Account } from '../../domain/accounts/Account';
import type { BalanceForecast } from '../../domain/balance/BalanceForecast';
import type { Category } from '../../domain/categories/Category';
import type { MerchantSettings } from '../../domain/merchants/MerchantSettings';
import type { LedgerData } from '../../state/LedgerData';

export type TrendsSource = {
  accounts: readonly Account[];
  data: LedgerData | null;
  categories: readonly Category[];
  merchants: MerchantSettings;
  forecast: BalanceForecast | null;
  month: string | null;
};
