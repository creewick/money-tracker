import { useMemo } from 'react';
import { localToday } from '../../state/localToday';
import { useCategories } from '../../state/useCategories';
import { useLedger } from '../../state/useLedger';
import type { SavingsInput } from './SavingsInput';

export function useSavingsInput(): SavingsInput | null {
  const ledger = useLedger();
  const categories = useCategories();
  const today = localToday();
  return useMemo(
    () => (ledger === null ? null : { ledger, categories, today }),
    [ledger, categories, today],
  );
}
