import type { BalanceForecast } from '../balance/BalanceForecast';
import { monthOf } from '../dates/monthOf';
import { yearOf } from '../dates/yearOf';
import { buildMonthData } from './buildMonthData';
import type { MonthMap } from './MonthMap';
import { monthRange } from './monthRange';

export function buildMonthMap(forecast: BalanceForecast, today: string): MonthMap {
  const first = monthOf(forecast.timeline.first);
  const from = `${yearOf(first)}-01`;
  const months = monthRange(from, `${yearOf(today)}-12`);
  const entries = months.map((month) => [month, buildMonthData(forecast, month, today)] as const);
  return { byMonth: new Map(entries), first };
}
