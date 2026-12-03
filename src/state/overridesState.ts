import { EMPTY_OVERRIDES } from '../domain/overrides/EMPTY_OVERRIDES';
import type { OperationOverrides } from '../domain/overrides/OperationOverrides';
import { createValueStore } from './createValueStore';

export const overridesState = createValueStore<OperationOverrides>(EMPTY_OVERRIDES);
