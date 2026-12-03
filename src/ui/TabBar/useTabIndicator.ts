import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { listen } from '../listen';
import { moveIndicator } from './moveIndicator';

type BarRef = RefObject<HTMLElement | null>;
type IndicatorRef = RefObject<HTMLSpanElement | null>;

export function useTabIndicator(active: string): { barRef: BarRef; indicatorRef: IndicatorRef } {
  const barRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    moveIndicator(barRef.current, indicatorRef.current, active !== '');
  }, [active]);
  useEffect(() => followResize(barRef, indicatorRef), []);
  return { barRef, indicatorRef };
}

function followResize(barRef: BarRef, indicatorRef: IndicatorRef): () => void {
  return listen(window, 'resize', () => {
    moveIndicator(barRef.current, indicatorRef.current, false);
  });
}
