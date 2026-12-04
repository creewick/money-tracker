import type { Lockout } from '../../domain/passcode/Lockout';
import { NO_LOCKOUT } from '../../domain/passcode/NO_LOCKOUT';
import { createValueStore } from '../createValueStore';

export const lockoutState = createValueStore<Lockout>(NO_LOCKOUT);
