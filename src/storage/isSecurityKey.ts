import { STORAGE_KEYS } from './STORAGE_KEYS';

const SECURITY_KEYS = [STORAGE_KEYS.vault, STORAGE_KEYS.lockout];

export function isSecurityKey(key: string): boolean {
  return SECURITY_KEYS.some((name) => key === name || key.startsWith(`${name}_`));
}
