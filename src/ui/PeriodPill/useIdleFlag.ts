import { useState } from 'react';
import { useTouch } from './useTouch';

type IdleFlag = { active: boolean; touch: () => void };

export function useIdleFlag(delayMs: number): IdleFlag {
  const [active, setActive] = useState(false);
  return { active, touch: useTouch(setActive, delayMs) };
}
