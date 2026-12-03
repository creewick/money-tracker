import { createMemoryStore } from '../storage/createMemoryStore';
import type { Snapshot } from '../storage/readSnapshot';
import { loadAccountsState } from './loadAccountsState';
import { loadCategoriesState } from './loadCategoriesState';
import { loadLedgerState } from './loadLedgerState';

export async function loadStateFrom(snapshot: Snapshot): Promise<void> {
  const store = createMemoryStore(snapshot);
  await loadCategoriesState(store);
  await loadAccountsState(store);
  await loadLedgerState(store);
}
