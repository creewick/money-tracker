import type { MerchantSettings } from './MerchantSettings';

export function merchantDisplayName(
  settings: MerchantSettings,
  key: string,
  fallback: string,
): string {
  return settings.edits[key]?.name ?? fallback;
}
