import { useMemo } from 'react';
import type { Ledger } from '../domain/summary/Ledger';
import { accountsState } from './accountsState';
import { ledgerDataState } from './ledgerDataState';
import { useValueStore } from './useValueStore';

export function useLedger(): Ledger | null {
  const accounts = useValueStore(accountsState);
  const data = useValueStore(ledgerDataState);
  return useMemo(() => (data === null ? null : { accounts, ...data }), [accounts, data]);
}
