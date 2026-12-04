import type { BalanceForecast } from '../balance/BalanceForecast';
import type { PaydayInput } from './PaydayInput';

export function paydayInputOf(forecast: BalanceForecast, today: string): PaydayInput {
  const schedule = { model: forecast.model, last: forecast.timeline.last, today };
  return { schedule, timeline: forecast.timeline, operations: forecast.operations };
}
