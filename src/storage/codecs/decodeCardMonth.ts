import type { CardMonth } from '../../domain/ledger/CardMonth';
import type { StatementSource } from '../../domain/ledger/StatementSource';
import { operationKey } from '../../domain/statement/operationKey';
import type { StatementOperation } from '../../domain/statement/StatementOperation';
import type { StoredCardMonth } from '../schemas/storedCardMonthSchema';
import { fromDatedTuple } from './fromDatedTuple';

type StoredOperation = StoredCardMonth['o'][number];
type StoredSource = StoredCardMonth['s'][number];

export function decodeCardMonth(stored: StoredCardMonth): CardMonth {
  const operations = stored.o.map(decodeOperation);
  return {
    operations,
    balances: stored.b.map(fromDatedTuple),
    sources: stored.s.map(decodeSource),
  };
}

function decodeOperation(stored: StoredOperation): StatementOperation {
  const [date, amount, type, merchant, note, index] = stored;
  const key = operationKey({ date, amount, merchant, note }, index);
  return { key, date, amount, type, merchant, note };
}

function decodeSource([from, to, opening, closing]: StoredSource): StatementSource {
  return { from, to, opening, closing };
}
