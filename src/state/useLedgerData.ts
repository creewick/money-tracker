import { useMemo } from 'react';
import { withOverrides } from '../domain/overrides/withOverrides';
import { withMissingTransfers } from '../domain/transfers/withMissingTransfers';
import type { LedgerData } from './LedgerData';
import { ledgerDataState } from './ledgerDataState';
import { overridesState } from './overridesState';
import { useAccounts } from './useAccounts';
import { useDemoLedger } from './useDemoLedger';
import { useValueStore } from './useValueStore';

export function useLedgerData(): LedgerData | null {
  const stored = useValueStore(ledgerDataState);
  const data = useDemoLedger() ?? stored;
  const overrides = useValueStore(overridesState);
  const accounts = useAccounts();
  const full = useMemo(() => data && withMissingTransfers({ ...data, accounts }), [accounts, data]);
  return useMemo(() => full && withOverrides(full, overrides), [full, overrides]);
}
