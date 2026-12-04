import type { MonthBalanceLine } from '../domain/balance/MonthBalanceLine';
import type { BalanceLineShape } from './BalanceLineShape';
import { lastFactDot } from './lastFactDot';
import { lineScale } from './lineScale';
import { placeSeries } from './placeSeries';

export function shapeBalanceLine({ fact, forecast }: MonthBalanceLine): BalanceLineShape | null {
  const known = [...fact, ...forecast].filter((value) => value !== null);
  if (known.length === 0) return null;
  const place = lineScale(known, fact.length);
  const dot = lastFactDot(fact, place);
  return { fact: placeSeries(fact, place), forecast: placeSeries(forecast, place), dot };
}
