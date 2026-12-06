import type { ForecastModel } from '../forecast/ForecastModel';

export function regularMerchantKeys(model: ForecastModel | null): Set<string> {
  const recurring = model?.recurring.map((payment) => payment.merchantKey) ?? [];
  const planned = model?.plans.map(({ plan }) => plan.merchantKey) ?? [];
  return new Set([...recurring, ...planned].filter((key) => key !== ''));
}
