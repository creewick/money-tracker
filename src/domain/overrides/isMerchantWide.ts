import type { OperationOverrides } from './OperationOverrides';

type Target = { ref: string; merchantKey: string };

export function isMerchantWide(overrides: OperationOverrides, target: Target): boolean {
  const own = overrides.categories[target.ref];
  return own === undefined && overrides.merchants[target.merchantKey] !== undefined;
}
