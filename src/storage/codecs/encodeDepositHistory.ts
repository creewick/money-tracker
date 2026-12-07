import type { DepositHistory } from '../../domain/ledger/DepositHistory';
import type { StoredDepositHistory } from '../schemas/storedDepositHistorySchema';
import { toDatedTuple } from './toDatedTuple';

export function encodeDepositHistory(history: DepositHistory): StoredDepositHistory {
  const { balances, interest, topUps } = history;
  const stored = { v: 1 as const, b: balances.map(toDatedTuple), i: interest.map(toDatedTuple) };
  return topUps === undefined ? stored : { ...stored, t: topUps.map(toDatedTuple) };
}
