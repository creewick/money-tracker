import type { RefObject } from 'react';
import { hapticSelection } from '../../telegram/hapticSelection';

type OnIndex = (index: number) => void;

export function settledIndex(shown: RefObject<number>, onIndex: OnIndex): OnIndex {
  return (next) => {
    if (next === shown.current) return;
    hapticSelection();
    onIndex(next);
  };
}
