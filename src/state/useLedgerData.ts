import { useMemo } from 'react';
import { withOverrides } from '../domain/overrides/withOverrides';
import type { LedgerData } from './LedgerData';
import { ledgerDataState } from './ledgerDataState';
import { overridesState } from './overridesState';
import { useValueStore } from './useValueStore';

export function useLedgerData(): LedgerData | null {
  const data = useValueStore(ledgerDataState);
  const overrides = useValueStore(overridesState);
  return useMemo(() => (data === null ? null : withOverrides(data, overrides)), [data, overrides]);
}
