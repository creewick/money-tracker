import { EMPTY_MERCHANT_SETTINGS } from '../domain/merchants/EMPTY_MERCHANT_SETTINGS';
import type { MerchantSettings } from '../domain/merchants/MerchantSettings';
import { createValueStore } from './createValueStore';

export const merchantSettingsState = createValueStore<MerchantSettings>(EMPTY_MERCHANT_SETTINGS);
