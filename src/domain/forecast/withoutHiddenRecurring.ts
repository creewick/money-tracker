import type { ForecastModel } from './ForecastModel';

export function withoutHiddenRecurring(
  model: ForecastModel,
  hidden: readonly string[],
): ForecastModel {
  if (hidden.length === 0) return model;
  return { ...model, recurring: model.recurring.filter((p) => !hidden.includes(p.merchantKey)) };
}
