import { useAccounts } from '../../state/useAccounts';
import { useBalanceForecast } from '../../state/useBalanceForecast';
import { useCategories } from '../../state/useCategories';
import { useLedgerData } from '../../state/useLedgerData';
import { useMerchantSettings } from '../../state/useMerchantSettings';
import type { TrendsSource } from './TrendsSource';
import { useTrendsMonth } from './useTrendsMonth';

export function useTrendsSource(): TrendsSource {
  const accounts = useAccounts();
  const data = useLedgerData();
  const categories = useCategories();
  const merchants = useMerchantSettings();
  const forecast = useBalanceForecast();
  return { accounts, data, categories, merchants, forecast, month: useTrendsMonth() };
}
