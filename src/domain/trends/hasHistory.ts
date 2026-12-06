import { TRENDS } from './TRENDS';
import type { TrendsFrame } from './TrendsFrame';

export function hasHistory(frame: TrendsFrame, minDays: number): boolean {
  return frame.coveredDays >= minDays && frame.history.length >= TRENDS.minHistory;
}
