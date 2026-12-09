import { useMemo } from 'react';
import type { TrendsData } from '../../domain/trends/TrendsData';
import { trendsOfLedger } from './trendsOfLedger';
import { useTrendsSource } from './useTrendsSource';

export function useTrendsData(): TrendsData | null {
  const { accounts, data, categories, merchants, forecast } = useTrendsSource();
  return useMemo(
    () => trendsOfLedger({ accounts, data, categories, merchants, forecast }),
    [accounts, data, categories, merchants, forecast],
  );
}
