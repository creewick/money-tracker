import { useMemo } from 'react';
import type { OverviewInput } from '../../../domain/overview/OverviewInput';
import { localToday } from '../../../state/localToday';
import { useBalanceForecast } from '../../../state/useBalanceForecast';
import { useCategories } from '../../../state/useCategories';
import { useLedger } from '../../../state/useLedger';

export function useOverviewInput(): OverviewInput | null {
  const ledger = useLedger();
  const categories = useCategories();
  const forecast = useBalanceForecast();
  const today = localToday();
  return useMemo(
    () => (ledger === null ? null : { ledger, categories, forecast, today }),
    [ledger, categories, forecast, today],
  );
}
