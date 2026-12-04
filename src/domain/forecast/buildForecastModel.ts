import type { Plan } from '../plans/Plan';
import { separatePlanned } from '../plans/separatePlanned';
import { EMPTY_FORECAST_MODEL } from './EMPTY_FORECAST_MODEL';
import { FORECAST } from './FORECAST';
import type { ForecastModel } from './ForecastModel';
import type { ForecastOperation } from './ForecastOperation';
import { historyModel } from './historyModel';
import { historyWindow } from './historyWindow';

type Ops = readonly ForecastOperation[];
type Plans = readonly Plan[];

export function buildForecastModel(ops: Ops, last: string, plans: Plans = []): ForecastModel {
  const { scheduled, free } = separatePlanned(ops, plans, last);
  if (ops.length === 0) return { ...EMPTY_FORECAST_MODEL, plans: scheduled };
  const first = ops.map((o) => o.date).reduce((a, b) => (b < a ? b : a));
  const window = historyWindow(first, last, FORECAST.historyDays);
  const recent = historyWindow(first, last, FORECAST.everydayDays);
  return { ...historyModel(free, window, recent), plans: scheduled };
}
