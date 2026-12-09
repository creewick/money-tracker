import { useMemo } from 'react';
import { applyMerchantNames } from '../domain/merchants/applyMerchantNames';
import type { MerchantSummary } from '../domain/merchants/MerchantSummary';
import { useMerchantSettings } from './useMerchantSettings';
import { useMerchantSummaries } from './useMerchantSummaries';

export function useMerchants(): readonly MerchantSummary[] {
  const summaries = useMerchantSummaries();
  const settings = useMerchantSettings();
  return useMemo(() => applyMerchantNames(summaries, settings), [summaries, settings]);
}
