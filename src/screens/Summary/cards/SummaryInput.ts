import type { Screen } from '../../../app/Screen';
import type { BalanceTimeline } from '../../../domain/balance/BalanceTimeline';
import type { BalanceForecast } from '../../../domain/balance/BalanceForecast';
import type { Category } from '../../../domain/categories/Category';
import type { FoodSettings } from '../../../domain/food/FoodSettings';
import type { Ledger } from '../../../domain/summary/Ledger';

export type SummaryInput = {
  ledger: Ledger;
  today: string;
  categories: readonly Category[];
  forecast: BalanceForecast | null;
  timeline: BalanceTimeline | null;
  pastMonth: boolean;
  hiddenMerchants: ReadonlySet<string>;
  foodSettings: FoodSettings;
  open: (screen: Screen) => void;
};
