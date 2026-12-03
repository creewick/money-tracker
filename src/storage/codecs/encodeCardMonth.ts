import type { CardMonth } from '../../domain/ledger/CardMonth';
import type { StatementSource } from '../../domain/ledger/StatementSource';
import { occurrenceOf } from '../../domain/statement/occurrenceOf';
import type { StatementOperation } from '../../domain/statement/StatementOperation';
import type { StoredCardMonth } from '../schemas/storedCardMonthSchema';
import { toDatedTuple } from './toDatedTuple';

export function encodeCardMonth(month: CardMonth): StoredCardMonth {
  const o = month.operations.map(encodeOperation);
  return { v: 1, o, b: month.balances.map(toDatedTuple), s: month.sources.map(encodeSource) };
}

function encodeOperation(o: StatementOperation): StoredCardMonth['o'][number] {
  return [o.date, o.amount, o.type, o.merchant, o.note, occurrenceOf(o.key)];
}

function encodeSource(s: StatementSource): StoredCardMonth['s'][number] {
  return [s.from, s.to, s.opening, s.closing];
}
