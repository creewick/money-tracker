import { storage } from '../app/storage';
import { saveOverrides } from '../data/saveOverrides';
import type { OperationOverrides } from '../domain/overrides/OperationOverrides';
import { overridesSaveQueue } from './overridesSaveQueue';
import { overridesState } from './overridesState';

export function updateOverrides(
  change: (overrides: OperationOverrides) => OperationOverrides,
): void {
  const overrides = change(overridesState.get());
  overridesState.set(overrides);
  overridesSaveQueue.push(() => saveOverrides(storage, overrides));
}
