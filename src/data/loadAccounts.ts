import * as z from 'zod/mini';
import type { Account } from '../domain/accounts/Account';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { accountSchema } from '../storage/schemas/accountSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadAccounts(store: KeyValueStore): Promise<Account[]> {
  return (await readJson(store, STORAGE_KEYS.accounts, z.array(accountSchema))) ?? [];
}
