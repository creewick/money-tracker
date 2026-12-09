import type { Screen } from '../../../app/Screen';
import type { BalanceForecast } from '../../../domain/balance/BalanceForecast';
import type { Category } from '../../../domain/categories/Category';
import type { Ledger } from '../../../domain/summary/Ledger';

export type SummaryInput = {
  ledger: Ledger;
  today: string;
  categories: readonly Category[];
  forecast: BalanceForecast | null;
  hiddenMerchants: ReadonlySet<string>;
  open: (screen: Screen) => void;
};
