import { useMemo } from 'react';
import { demoLedger } from '../domain/demo/demoLedger';
import type { Ledger } from '../domain/summary/Ledger';
import { accountsState } from './accountsState';
import { ledgerDataState } from './ledgerDataState';
import { localToday } from './localToday';
import { useValueStore } from './useValueStore';

export function useDemoLedger(): Ledger | null {
  const empty = useValueStore(accountsState).length === 0;
  const loaded = useValueStore(ledgerDataState) !== null;
  const today = localToday();
  return useMemo(() => (empty && loaded ? demoLedger(today) : null), [empty, loaded, today]);
}
