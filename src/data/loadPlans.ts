import type { PlanBook } from '../domain/plans/PlanBook';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedPlansSchema } from '../storage/schemas/storedPlansSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadPlans(store: KeyValueStore): Promise<PlanBook> {
  const stored = await readJson(store, STORAGE_KEYS.plans, storedPlansSchema);
  return { plans: stored?.plans ?? [], hidden: stored?.hidden ?? [] };
}
