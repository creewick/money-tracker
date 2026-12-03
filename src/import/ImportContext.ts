import type { Account } from '../domain/accounts/Account';
import type { Statement } from '../domain/statement/Statement';
import type { KeyValueStore } from '../storage/KeyValueStore';

export type AccountChoice = Account | 'new' | null;

export type ImportContext = {
  store: KeyValueStore;
  chooseAccount: (statement: Statement, candidates: readonly Account[]) => Promise<AccountChoice>;
  newId: () => string;
};
