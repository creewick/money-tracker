import type { Ledger } from '../domain/summary/Ledger';

export type LedgerData = Omit<Ledger, 'accounts'>;
