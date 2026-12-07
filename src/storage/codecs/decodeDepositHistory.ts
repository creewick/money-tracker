import type { DepositHistory } from '../../domain/ledger/DepositHistory';
import type { StoredDepositHistory } from '../schemas/storedDepositHistorySchema';
import { fromDatedTuple } from './fromDatedTuple';

export function decodeDepositHistory(stored: StoredDepositHistory): DepositHistory {
  const history = {
    balances: stored.b.map(fromDatedTuple),
    interest: stored.i.map(fromDatedTuple),
  };
  return stored.t === undefined ? history : { ...history, topUps: stored.t.map(fromDatedTuple) };
}
