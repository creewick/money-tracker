import type { Snapshot } from '../storage/readSnapshot';
import { loadAccountsState } from './loadAccountsState';
import { loadCategoriesState } from './loadCategoriesState';
import { loadLedgerState } from './loadLedgerState';
import { loadMerchantsState } from './loadMerchantsState';
import { loadOverridesState } from './loadOverridesState';
import { loadPlansState } from './loadPlansState';
import { loadViewState } from './loadViewState';
import { snapshotStore } from './snapshotStore';

export async function loadStateFrom(snapshot: Snapshot): Promise<void> {
  const store = snapshotStore(snapshot);
  await loadCategoriesState(store);
  await loadMerchantsState(store);
  await loadOverridesState(store);
  await loadPlansState(store);
  await loadViewState(store);
  await loadAccountsState(store);
  await loadLedgerState(store);
}
