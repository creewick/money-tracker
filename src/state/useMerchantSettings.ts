import type { MerchantSettings } from '../domain/merchants/MerchantSettings';
import { merchantSettingsState } from './merchantSettingsState';
import { useValueStore } from './useValueStore';

export function useMerchantSettings(): MerchantSettings {
  return useValueStore(merchantSettingsState);
}
