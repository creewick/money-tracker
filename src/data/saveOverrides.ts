import type { OperationOverrides } from '../domain/overrides/OperationOverrides';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

export async function saveOverrides(
  store: KeyValueStore,
  overrides: OperationOverrides,
): Promise<void> {
  await writeJson(store, STORAGE_KEYS.overrides, overrides);
}
