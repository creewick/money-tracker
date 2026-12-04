import type { ScheduledPlan } from '../plans/ScheduledPlan';
import type { ForecastShares } from './ForecastShares';
import type { RecurringPayment } from './RecurringPayment';

export type ForecastModel = {
  recurring: readonly RecurringPayment[];
  plans: readonly ScheduledPlan[];
  weekdaySpending: readonly number[];
  bigPerDay: number;
  incomePerDay: number;
  shares: ForecastShares;
};
