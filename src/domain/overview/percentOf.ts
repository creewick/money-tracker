import { OVERVIEW_RULES } from './OVERVIEW_RULES';

export function percentOf(part: number, whole: number): number {
  return whole === 0 ? 0 : Math.round((part / whole) * OVERVIEW_RULES.percent);
}
