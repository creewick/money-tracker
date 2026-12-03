import type { OperationOverrides } from './OperationOverrides';
import { withoutKey } from './withoutKey';

type Change = { ref: string; merchantKey: string; categoryId: string; forMerchant: boolean };
type Overrides = OperationOverrides;

export function setOperationCategory(overrides: Overrides, change: Change): Overrides {
  const categories = withoutKey(overrides.categories, change.ref);
  const merchants = { ...overrides.merchants };
  if (change.forMerchant) merchants[change.merchantKey] = change.categoryId;
  else categories[change.ref] = change.categoryId;
  return { ...overrides, categories, merchants };
}
