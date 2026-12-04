import type { PlanBook } from '../domain/plans/PlanBook';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

const VERSION = 1;

export async function savePlans(store: KeyValueStore, book: PlanBook): Promise<void> {
  await writeJson(store, STORAGE_KEYS.plans, { v: VERSION, ...book });
}
