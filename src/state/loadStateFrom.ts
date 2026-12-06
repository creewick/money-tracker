import type { Snapshot } from '../storage/readSnapshot';
import { loadAppearanceState } from './loadAppearanceState';
import { loadAccountsState } from './loadAccountsState';
import { loadCategoriesState } from './loadCategoriesState';
import { loadLedgerState } from './loadLedgerState';
import { loadOverridesState } from './loadOverridesState';
import { loadPlansState } from './loadPlansState';
import { loadSummaryLayoutState } from './loadSummaryLayoutState';
import { snapshotStore } from './snapshotStore';

export async function loadStateFrom(snapshot: Snapshot): Promise<void> {
  const store = snapshotStore(snapshot);
  await loadCategoriesState(store);
  await loadOverridesState(store);
  await loadPlansState(store);
  await loadSummaryLayoutState(store);
  await loadAppearanceState(store);
  await loadAccountsState(store);
  await loadLedgerState(store);
}
