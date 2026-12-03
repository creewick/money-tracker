import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { moveIndicator } from './moveIndicator';
import { observeChildren } from './observeChildren';

type BarRef = RefObject<HTMLElement | null>;
type IndicatorRef = RefObject<HTMLSpanElement | null>;

export function useTabIndicator(active: string): { barRef: BarRef; indicatorRef: IndicatorRef } {
  const barRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    moveIndicator(barRef.current, indicatorRef.current, active !== '');
  }, [active]);
  useEffect(() => followResize(barRef.current, indicatorRef.current), []);
  return { barRef, indicatorRef };
}

function followResize(
  bar: HTMLElement | null,
  indicator: HTMLElement | null,
): (() => void) | undefined {
  if (bar === null) return undefined;
  return observeChildren(bar, () => {
    moveIndicator(bar, indicator, false);
  });
}
