import type { MerchantSettings } from '../domain/merchants/MerchantSettings';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

export async function saveMerchantSettings(
  store: KeyValueStore,
  settings: MerchantSettings,
): Promise<void> {
  await writeJson(store, STORAGE_KEYS.merchants, settings);
}
