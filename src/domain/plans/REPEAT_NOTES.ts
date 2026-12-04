import type { PlanRepeat } from './PlanRepeat';

export const REPEAT_NOTES: Readonly<Record<PlanRepeat, string>> = {
  month: '',
  week: ' · каждую неделю',
  year: ' · каждый год',
  once: ' · разовый',
};
