import { createValueStore } from '../createValueStore';
import type { LockStatus } from './LockStatus';

export const lockState = createValueStore<LockStatus>('loading');
