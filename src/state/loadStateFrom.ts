import type { KeyValueStore } from '../storage/KeyValueStore';
import type { Snapshot } from '../storage/readSnapshot';
import { loadAccountsState } from './loadAccountsState';
import { loadCategoriesState } from './loadCategoriesState';
import { loadLedgerState } from './loadLedgerState';
import { loadMerchantsState } from './loadMerchantsState';
import { loadOverridesState } from './loadOverridesState';
import { loadPlansState } from './loadPlansState';
import { loadViewState } from './loadViewState';
import { notificationBatch } from './notificationBatch';
import { snapshotStore } from './snapshotStore';

export function loadStateFrom(snapshot: Snapshot): Promise<void> {
  return notificationBatch.run(() => loadAll(snapshotStore(snapshot)));
}

async function loadAll(store: KeyValueStore): Promise<void> {
  await loadCategoriesState(store);
  await loadMerchantsState(store);
  await loadOverridesState(store);
  await loadPlansState(store);
  await loadViewState(store);
  await loadAccountsState(store);
  await loadLedgerState(store);
}
