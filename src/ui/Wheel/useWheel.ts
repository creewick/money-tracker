import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { scrollWheelTo } from './scrollWheelTo';
import { watchWheel } from './watchWheel';

type WheelRef = RefObject<HTMLDivElement | null>;

export function useWheel(index: number, onIndex: (index: number) => void): WheelRef {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    scrollWheelTo(ref.current, index, 'instant');
  }, [index]);
  useEffect(() => watchWheel(ref.current, onIndex), [onIndex]);
  return ref;
}
