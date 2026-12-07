import { useMemo } from 'react';
import { withOverrides } from '../domain/overrides/withOverrides';
import { withMissingTransfers } from '../domain/transfers/withMissingTransfers';
import { accountsState } from './accountsState';
import type { LedgerData } from './LedgerData';
import { ledgerDataState } from './ledgerDataState';
import { overridesState } from './overridesState';
import { useValueStore } from './useValueStore';

export function useLedgerData(): LedgerData | null {
  const data = useValueStore(ledgerDataState);
  const overrides = useValueStore(overridesState);
  const accounts = useValueStore(accountsState);
  const full = useMemo(
    () => (data === null ? null : withMissingTransfers({ accounts, ...data })),
    [accounts, data],
  );
  return useMemo(() => (full === null ? null : withOverrides(full, overrides)), [full, overrides]);
}
