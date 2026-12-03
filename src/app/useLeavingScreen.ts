import { useState } from 'react';
import { prefersLessMotion } from '../ui/prefersLessMotion';
import type { Screen } from './Screen';

type LeavingScreen = { leaving: Screen | null; clear: () => void };

export function useLeavingScreen(screen: Screen | null): LeavingScreen {
  const [previous, setPrevious] = useState(screen);
  const [leaving, setLeaving] = useState<Screen | null>(null);
  if (screen !== previous) {
    setPrevious(screen);
    setLeaving(screen === null && !prefersLessMotion() ? previous : null);
  }
  return { leaving, clear: clearer(setLeaving) };
}

function clearer(set: (screen: Screen | null) => void): () => void {
  return () => {
    set(null);
  };
}
