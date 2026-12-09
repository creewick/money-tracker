import { useMemo } from 'react';
import { hiddenMerchantKeys } from '../domain/merchants/hiddenMerchantKeys';
import { useMerchantSettings } from './useMerchantSettings';

export function useHiddenMerchants(): ReadonlySet<string> {
  const settings = useMerchantSettings();
  return useMemo(() => hiddenMerchantKeys(settings), [settings]);
}
