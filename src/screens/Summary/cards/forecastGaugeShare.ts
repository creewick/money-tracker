import { GAUGE_SHAPE } from '../../../charts/GAUGE_SHAPE';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import { gaugeShare } from './gaugeShare';

const MIN_MARK_GAP_DEGREES = 3;
const MIN_SHARE_GAP = MIN_MARK_GAP_DEGREES / GAUGE_SHAPE.sweep;

export function forecastGaugeShare(
  current: MonthTotals,
  projection: MonthTotals | null,
): number | undefined {
  if (projection === null) return undefined;
  const share = gaugeShare(projection);
  return Math.abs(share - gaugeShare(current)) > MIN_SHARE_GAP ? share : undefined;
}
