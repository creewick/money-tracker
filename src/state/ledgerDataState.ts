import { createValueStore } from './createValueStore';
import type { LedgerData } from './LedgerData';

export const ledgerDataState = createValueStore<LedgerData | null>(null);
