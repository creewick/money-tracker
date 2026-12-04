import type { Category } from '../categories/Category';
import type { Plan } from '../plans/Plan';
import type { OperationRecord } from '../search/OperationRecord';
import type { Ledger } from '../summary/Ledger';

export type BalanceForecastSource = {
  ledger: Ledger;
  records: readonly OperationRecord[];
  categories: readonly Category[];
  plans: readonly Plan[];
  hidden?: readonly string[];
  today: string;
};
