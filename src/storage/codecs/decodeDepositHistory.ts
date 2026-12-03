import type { DepositHistory } from '../../domain/ledger/DepositHistory';
import type { StoredDepositHistory } from '../schemas/storedDepositHistorySchema';
import { fromDatedTuple } from './fromDatedTuple';

export function decodeDepositHistory(stored: StoredDepositHistory): DepositHistory {
  return { balances: stored.b.map(fromDatedTuple), interest: stored.i.map(fromDatedTuple) };
}
