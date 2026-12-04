import { useState } from 'react';
import { prefersLessMotion } from '../ui/prefersLessMotion';
import type { LeaveMotion } from './LeaveMotion';
import type { Screen } from './Screen';

type LeavingScreen = { leaving: Screen | null; clear: () => void };
type Screens = readonly Screen[];

export function useLeavingScreen(screens: Screens, leave: LeaveMotion): LeavingScreen {
  const [previous, setPrevious] = useState(screens);
  const [leaving, setLeaving] = useState<Screen | null>(null);
  if (screens !== previous) {
    setPrevious(screens);
    setLeaving(leave === 'slide' ? poppedScreen(previous, screens) : null);
  }
  return { leaving, clear: clearer(setLeaving) };
}

function poppedScreen(previous: Screens, screens: Screens): Screen | null {
  if (prefersLessMotion() || screens.length >= previous.length) return null;
  return previous.at(-1) ?? null;
}

function clearer(set: (screen: Screen | null) => void): () => void {
  return () => {
    set(null);
  };
}
