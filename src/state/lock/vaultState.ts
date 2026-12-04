import type { VaultRecord } from '../../security/VaultRecord';
import { createValueStore } from '../createValueStore';

export const vaultState = createValueStore<VaultRecord | null>(null);
