import type { ChartMode } from './ChartMode';

export const MONTHS_IN_MODE: Record<Exclude<ChartMode, 'week'>, number> = {
  month: 1,
  quarter: 3,
  half: 6,
  year: 12,
};
