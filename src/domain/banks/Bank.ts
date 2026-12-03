import type { AccountKind } from '../accounts/AccountKind';
import type { AccountType } from './AccountType';

export type Bank = { name: string; accounts: Record<AccountKind, AccountType> };
