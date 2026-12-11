import type { BarChartGeometry } from './BarChartGeometry';
import type { LinePoint } from './LinePoint';
import type { LineSeries } from './LineSeries';
import { placeSeries } from './placeSeries';
import { slotCenter } from './slotCenter';

export function monthLineSeries(
  values: readonly (number | null)[],
  geo: BarChartGeometry,
): LineSeries {
  const place = ({ index, value }: LinePoint): { x: number; y: number } => ({
    x: slotCenter(geo, index),
    y: geo.y(value),
  });
  return placeSeries(values, place, geo.baseline);
}
