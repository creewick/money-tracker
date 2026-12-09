import type { MerchantSettings } from './MerchantSettings';

export function isMerchantShownInTrends(settings: MerchantSettings, key: string): boolean {
  return settings.edits[key]?.showInTrends !== false;
}
