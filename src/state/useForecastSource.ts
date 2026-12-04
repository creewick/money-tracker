import type { Ledger } from '../domain/summary/Ledger';
import type { PlanBook } from '../domain/plans/PlanBook';
import type { BalanceForecastSource } from '../domain/balance/BalanceForecastSource';
import { useCategories } from './useCategories';
import { useLedger } from './useLedger';
import { useOperationRecords } from './useOperationRecords';
import { usePlanBook } from './usePlanBook';

type Base = Pick<BalanceForecastSource, 'records' | 'categories'>;
type Source = Base & PlanBook & { ledger: Ledger | null };

export function useForecastSource(): Source {
  const book = usePlanBook();
  return {
    ledger: useLedger(),
    records: useOperationRecords(),
    categories: useCategories(),
    ...book,
  };
}
