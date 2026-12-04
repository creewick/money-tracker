import { weekdayIndex } from '../dates/weekdayIndex';
import type { ForecastModel } from './ForecastModel';

export function dailyChange(model: ForecastModel, date: string): number {
  const spending = (model.weekdaySpending[weekdayIndex(date)] ?? 0) + model.bigPerDay;
  return model.incomePerDay - spending;
}
