import { useAccounts } from '../../state/useAccounts';
import { useBalanceForecast } from '../../state/useBalanceForecast';
import { useCategories } from '../../state/useCategories';
import { useLedgerData } from '../../state/useLedgerData';
import type { SummarySource } from './SummarySource';

type Parts = Pick<SummarySource, 'accounts' | 'data' | 'categories' | 'forecast'>;

export function useLedgerParts(): Parts {
  const [accounts, data] = [useAccounts(), useLedgerData()];
  return { accounts, data, categories: useCategories(), forecast: useBalanceForecast() };
}
