import type { DepositHistory } from '../../domain/ledger/DepositHistory';
import type { StoredDepositHistory } from '../schemas/storedDepositHistorySchema';
import { toDatedTuple } from './toDatedTuple';

export function encodeDepositHistory(history: DepositHistory): StoredDepositHistory {
  return { v: 1, b: history.balances.map(toDatedTuple), i: history.interest.map(toDatedTuple) };
}
