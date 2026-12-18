import { useEffect, useMemo } from 'react';
import { idleDebouncer } from './idleDebouncer';

type SetActive = (active: boolean) => void;

export function useTouch(setActive: SetActive, delayMs: number): () => void {
  const timer = useMemo(() => idleDebouncer(setActive, delayMs), [setActive, delayMs]);
  useEffect(() => timer.cancel, [timer]);
  return () => {
    setActive(true);
    timer.call();
  };
}
