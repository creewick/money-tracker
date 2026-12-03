import type { Account } from '../domain/accounts/Account';
import { createValueStore } from './createValueStore';

export const accountsState = createValueStore<readonly Account[]>([]);
