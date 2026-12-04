import type { ForecastOperation } from './ForecastOperation';

export type EverydayParts = {
  income: ForecastOperation[];
  big: ForecastOperation[];
  small: ForecastOperation[];
};
