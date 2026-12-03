import { BANKS } from '../banks/BANKS';
import type { Account } from './Account';

export function accountTypeName(account: Pick<Account, 'bank' | 'kind'>): string {
  return BANKS[account.bank].accounts[account.kind].typeName;
}
