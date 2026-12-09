import { storage } from '../app/storage';
import { saveMerchantSettings } from '../data/saveMerchantSettings';
import type { MerchantSettings } from '../domain/merchants/MerchantSettings';
import { merchantSettingsState } from './merchantSettingsState';
import { merchantsSaveQueue } from './merchantsSaveQueue';

export function updateMerchantSettings(
  change: (settings: MerchantSettings) => MerchantSettings,
): void {
  const settings = change(merchantSettingsState.get());
  merchantSettingsState.set(settings);
  merchantsSaveQueue.push(() => saveMerchantSettings(storage, settings));
}
