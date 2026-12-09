import { EMPTY_MERCHANT_SETTINGS } from '../domain/merchants/EMPTY_MERCHANT_SETTINGS';
import type { MerchantSettings } from '../domain/merchants/MerchantSettings';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { merchantSettingsSchema } from '../storage/schemas/merchantSettingsSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadMerchantSettings(store: KeyValueStore): Promise<MerchantSettings> {
  const stored = await readJson(store, STORAGE_KEYS.merchants, merchantSettingsSchema);
  return stored ?? EMPTY_MERCHANT_SETTINGS;
}
