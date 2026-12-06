import type { CategoryForecast } from '../forecast/CategoryForecast';

export type MonthData = {
  month: string;
  has: boolean;
  past: boolean;
  categories: CategoryForecast;
};
