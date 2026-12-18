import { useEffect } from 'react';
import { watchScrollSettle } from '../MonthSwiper/watchScrollSettle';
import { nearestItemIndex } from './nearestItemIndex';
import type { PillSettle } from './PillSettle';
import { settledIndex } from './settledIndex';

export function usePillSettle({ strip, shown, onIndex }: PillSettle): void {
  useEffect(
    () => watchScrollSettle(strip.current, settledIndex(shown, onIndex), nearestItemIndex),
    [strip, shown, onIndex],
  );
}
