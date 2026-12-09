import type { PlanRepeat } from './PlanRepeat';
import type { RepeatCadence } from './RepeatCadence';

export const REPEAT_CADENCE: Readonly<Record<PlanRepeat, RepeatCadence>> = {
  once: { unit: 'once' },
  week: { unit: 'days', every: 7 },
  biweek: { unit: 'days', every: 14 },
  month: { unit: 'months', every: 1 },
  quarter: { unit: 'months', every: 3 },
  halfyear: { unit: 'months', every: 6 },
  year: { unit: 'months', every: 12 },
};
