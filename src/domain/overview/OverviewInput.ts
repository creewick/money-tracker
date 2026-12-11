import type { BalanceForecast } from '../balance/BalanceForecast';
import type { Category } from '../categories/Category';
import type { FoodSettings } from '../food/FoodSettings';
import type { Ledger } from '../summary/Ledger';

export type OverviewInput = {
  ledger: Ledger;
  categories: readonly Category[];
  forecast: BalanceForecast | null;
  hiddenMerchants: ReadonlySet<string>;
  foodSettings: FoodSettings;
  today: string;
};
