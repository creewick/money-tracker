import type { PlanRepeat } from './PlanRepeat';

export const REPEAT_NOTES: Readonly<Record<PlanRepeat, string>> = {
  once: ' · разовый',
  week: ' · каждую неделю',
  biweek: ' · раз в 2 недели',
  month: '',
  quarter: ' · раз в 3 месяца',
  halfyear: ' · раз в 6 месяцев',
  year: ' · каждый год',
};
