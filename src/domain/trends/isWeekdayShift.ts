import { relativeChange } from './relativeChange';
import { TRENDS } from './TRENDS';

export function isWeekdayShift(current: number, usual: number): boolean {
  const big = Math.abs(relativeChange(current, usual)) >= TRENDS.minChange;
  const heavy = Math.abs(current - usual) >= TRENDS.minImpact;
  return big && heavy && Math.max(current, usual) >= TRENDS.minAmount;
}
