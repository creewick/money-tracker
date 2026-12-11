import type { Screen } from '../../app/Screen';
import type { Account } from '../../domain/accounts/Account';
import type { BalanceForecast } from '../../domain/balance/BalanceForecast';
import type { Category } from '../../domain/categories/Category';
import type { FoodSettings } from '../../domain/food/FoodSettings';
import type { LedgerData } from '../../state/LedgerData';

export type SummarySource = {
  accounts: readonly Account[];
  data: LedgerData | null;
  categories: readonly Category[];
  forecast: BalanceForecast | null;
  hiddenMerchants: ReadonlySet<string>;
  foodSettings: FoodSettings;
  open: (screen: Screen) => void;
};
