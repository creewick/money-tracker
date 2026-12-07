import { useMemo } from 'react';
import type { Ledger } from '../domain/summary/Ledger';
import { useAccounts } from './useAccounts';
import { useLedgerData } from './useLedgerData';

export function useLedger(): Ledger | null {
  const accounts = useAccounts();
  const data = useLedgerData();
  return useMemo(() => (data === null ? null : { accounts, ...data }), [accounts, data]);
}
