import { merchantDisplayName } from './merchantDisplayName';
import type { MerchantSettings } from './MerchantSettings';
import type { MerchantSummary } from './MerchantSummary';

export function applyMerchantNames(
  merchants: readonly MerchantSummary[],
  settings: MerchantSettings,
): MerchantSummary[] {
  return merchants.map((m) => ({ ...m, name: merchantDisplayName(settings, m.key, m.name) }));
}
