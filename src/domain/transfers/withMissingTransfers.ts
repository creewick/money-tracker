import type { CardMonth } from '../ledger/CardMonth';
import type { Ledger } from '../summary/Ledger';
import { findMissingTransfers } from './findMissingTransfers';
import type { MissingTransfer } from './MissingTransfer';
import { withTransfersInMonth } from './withTransfersInMonth';

type Months = ReadonlyMap<string, CardMonth>;

export function withMissingTransfers(ledger: Ledger): Ledger {
  const missing = findMissingTransfers(ledger);
  if (missing.length === 0) return ledger;
  const cards = [...ledger.cardMonths].map(
    ([id, months]) => [id, patched(months, ownBy(missing, id))] as const,
  );
  return { ...ledger, cardMonths: new Map(cards) };
}

function ownBy(missing: readonly MissingTransfer[], id: string): MissingTransfer[] {
  return missing.filter((transfer) => transfer.accountId === id);
}

function patched(months: Months, transfers: readonly MissingTransfer[]): Months {
  const entries = [...months].map(
    ([month, data]) => [month, withTransfersInMonth({ month, data }, transfers)] as const,
  );
  return new Map(entries);
}
