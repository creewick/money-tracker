import type { ForecastModel } from './ForecastModel';

const DAYS_IN_WEEK = 7;

export const EMPTY_FORECAST_MODEL: ForecastModel = {
  recurring: [],
  plans: [],
  weekdaySpending: Array.from({ length: DAYS_IN_WEEK }, () => 0),
  bigPerDay: 0,
  incomePerDay: 0,
  shares: { small: new Map(), big: new Map(), income: new Map() },
};
