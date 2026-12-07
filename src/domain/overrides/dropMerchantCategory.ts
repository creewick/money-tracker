import type { OperationOverrides } from './OperationOverrides';
import { setOperationCategory } from './setOperationCategory';
import { withoutKey } from './withoutKey';

type Change = { ref: string; merchantKey: string; categoryId: string };

export function dropMerchantCategory(
  overrides: OperationOverrides,
  change: Change,
): OperationOverrides {
  const kept = setOperationCategory(overrides, { ...change, forMerchant: false });
  return { ...kept, merchants: withoutKey(kept.merchants, change.merchantKey) };
}
