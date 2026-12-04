import { shouldRelock } from '../../domain/passcode/shouldRelock';
import { watchAppPresence } from '../../telegram/watchAppPresence';
import { bindArg } from '../../ui/bindArg';
import { createValueStore } from '../createValueStore';
import type { ValueStore } from '../ValueStore';
import { biometricBusyState } from './biometricBusyState';
import { lockState } from './lockState';
import { vaultState } from './vaultState';

type HiddenAt = ValueStore<number | null>;

export function watchRelock(): () => void {
  const hiddenAt: HiddenAt = createValueStore<number | null>(null);
  return watchAppPresence({ onLeave: bindArg(leave, hiddenAt), onReturn: bindArg(back, hiddenAt) });
}

function leave(hiddenAt: HiddenAt): void {
  if (lockState.get() !== 'open' || biometricBusyState.get()) return;
  if (hiddenAt.get() === null) hiddenAt.set(Date.now());
}

function back(hiddenAt: HiddenAt): void {
  const lockAfter = vaultState.get()?.lockAfter ?? null;
  const since = hiddenAt.get();
  hiddenAt.set(null);
  if (since !== null && shouldRelock({ hiddenAt: since, now: Date.now(), lockAfter }))
    lockState.set('locked');
}
