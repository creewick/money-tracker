import type { Account } from '../../domain/accounts/Account';
import type { Statement } from '../../domain/statement/Statement';
import type { AccountChoice } from '../ImportContext';

export type PendingChoice = {
  statement: Statement;
  candidates: readonly Account[];
  resolve: (choice: AccountChoice) => void;
};
