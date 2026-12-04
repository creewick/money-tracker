import { hapticNotify } from '../../telegram/hapticNotify';
import { NO_LOCKOUT } from '../../domain/passcode/NO_LOCKOUT';
import { lockState } from './lockState';
import { updateLockout } from './updateLockout';

export function openApp(): void {
  hapticNotify('success');
  updateLockout(NO_LOCKOUT);
  lockState.set('open');
}
