import type { Lockout } from '../../domain/passcode/Lockout';
import type { VaultRecord } from '../../security/VaultRecord';

export type Security = { vault: VaultRecord | null; lockout: Lockout };
