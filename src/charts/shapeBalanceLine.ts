import type { MonthBalanceLine } from '../domain/balance/MonthBalanceLine';
import type { BalanceLineShape } from './BalanceLineShape';
import { CHART_BOX } from './CHART_BOX';
import type { ChartBox } from './ChartBox';
import { lastFactDot } from './lastFactDot';
import { lineScale } from './lineScale';
import { placeSeries } from './placeSeries';

type Values = readonly (number | null)[];

export function shapeBalanceLine(
  { fact, forecast }: MonthBalanceLine,
  box: ChartBox = CHART_BOX,
): BalanceLineShape | null {
  const known = [...fact, ...forecast].filter((value) => value !== null);
  if (known.length === 0) return null;
  const place = lineScale(known, fact.length, box);
  const put = (values: Values) => placeSeries(values, place, box.height);
  return { fact: put(fact), forecast: put(forecast), dot: lastFactDot(fact, place) };
}
