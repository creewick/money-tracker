import type { DatedValue } from '../dates/DatedValue';
import type { ForecastModel } from './ForecastModel';

export type BalanceForecastInput = {
  model: ForecastModel;
  start: DatedValue;
  to: string;
};
