import type { BalanceForecast } from '../balance/BalanceForecast';
import { buildForecastModel } from '../forecast/buildForecastModel';
import type { Plan } from './Plan';
import type { ScheduleInput } from './ScheduleInput';

type Forecast = BalanceForecast | null;

export function scheduleInputOf(
  forecast: Forecast,
  plans: readonly Plan[],
  today: string,
): ScheduleInput {
  if (forecast === null) return { model: buildForecastModel([], today, plans), last: today, today };
  return { model: forecast.model, last: forecast.timeline.last, today };
}
