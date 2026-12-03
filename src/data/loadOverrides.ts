import { EMPTY_OVERRIDES } from '../domain/overrides/EMPTY_OVERRIDES';
import type { OperationOverrides } from '../domain/overrides/OperationOverrides';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { overridesSchema } from '../storage/schemas/overridesSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadOverrides(store: KeyValueStore): Promise<OperationOverrides> {
  return (await readJson(store, STORAGE_KEYS.overrides, overridesSchema)) ?? EMPTY_OVERRIDES;
}
