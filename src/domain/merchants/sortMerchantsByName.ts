import type { MerchantSummary } from './MerchantSummary';

export function sortMerchantsByName(merchants: readonly MerchantSummary[]): MerchantSummary[] {
  return [...merchants].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
}
