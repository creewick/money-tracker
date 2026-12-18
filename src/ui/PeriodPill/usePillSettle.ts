import { useEffect } from 'react';
import { watchScrollSettle } from '../MonthSwiper/watchScrollSettle';
import { pillItemWidth } from './pillItemWidth';
import type { PillSettle } from './PillSettle';
import { settledIndex } from './settledIndex';

export function usePillSettle({ strip, shown, onIndex }: PillSettle): void {
  useEffect(
    () => watchScrollSettle(strip.current, settledIndex(shown, onIndex), pillItemWidth),
    [strip, shown, onIndex],
  );
}
