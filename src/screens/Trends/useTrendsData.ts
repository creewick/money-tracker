import { useMemo } from 'react';
import type { TrendsData } from '../../domain/trends/TrendsData';
import { useAccounts } from '../../state/useAccounts';
import { useBalanceForecast } from '../../state/useBalanceForecast';
import { useCategories } from '../../state/useCategories';
import { useLedgerData } from '../../state/useLedgerData';
import { trendsOfLedger } from './trendsOfLedger';

export function useTrendsData(): TrendsData | null {
  const accounts = useAccounts();
  const data = useLedgerData();
  const categories = useCategories();
  const forecast = useBalanceForecast();
  return useMemo(
    () => trendsOfLedger({ accounts, data, categories, forecast }),
    [accounts, data, categories, forecast],
  );
}
