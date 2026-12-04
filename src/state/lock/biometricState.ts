import { createValueStore } from '../createValueStore';
import type { BiometricStatus } from './BiometricStatus';

export const biometricState = createValueStore<BiometricStatus | null>(null);
