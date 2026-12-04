import { useEffect, useRef, useState } from 'react';
import { PASSCODE } from '../../domain/passcode/PASSCODE';
import { biometricState } from '../../state/lock/biometricState';
import { dataKeyState } from '../../state/lock/dataKeyState';
import { openApp } from '../../state/lock/openApp';
import { unlockWithBiometric } from '../../state/lock/unlockWithBiometric';
import { useValueStore } from '../../state/useValueStore';

type CountFailure = (count: (previous: number) => number) => void;

export function useBiometricUnlock(): (() => void) | null {
  const enabled = useValueStore(biometricState)?.enabled ?? false;
  const [failures, setFailures] = useState(0);
  const attempt = biometricAttempt(setFailures);
  useFirstAttempt(enabled, attempt);
  return enabled && failures < PASSCODE.biometricAttempts ? attempt : null;
}

function biometricAttempt(countFailure: CountFailure): () => void {
  return () => {
    void unlockWithBiometric().then((key) => {
      if (key === null) countFailure((count) => count + 1);
      else openWith(key);
    });
  };
}

function openWith(key: CryptoKey): void {
  dataKeyState.set(key);
  openApp();
}

function useFirstAttempt(enabled: boolean, attempt: () => void): void {
  const started = useRef(false);
  useEffect(() => {
    if (!enabled || started.current) return;
    started.current = true;
    attempt();
  }, [enabled, attempt]);
}
