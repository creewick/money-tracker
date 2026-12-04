import { createMemoryStore } from '../storage/createMemoryStore';
import type { Snapshot } from '../storage/readSnapshot';
import { withCipher } from '../storage/withCipher';
import { loadAccountsState } from './loadAccountsState';
import { loadCategoriesState } from './loadCategoriesState';
import { loadLedgerState } from './loadLedgerState';
import { loadOverridesState } from './loadOverridesState';
import { loadPlansState } from './loadPlansState';
import { vaultCipher } from './lock/vaultCipher';

export async function loadStateFrom(snapshot: Snapshot): Promise<void> {
  const store = withCipher(createMemoryStore(snapshot), vaultCipher);
  await loadCategoriesState(store);
  await loadOverridesState(store);
  await loadPlansState(store);
  await loadAccountsState(store);
  await loadLedgerState(store);
}
