import { useEffect, useRef, type RefObject } from 'react';
import { scrollerStack } from './scrollerStack';

export function useRegisteredScroller(): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => register(ref.current), []);
  return ref;
}

function register(element: HTMLElement | null): (() => void) | undefined {
  if (element === null) return undefined;
  scrollerStack.push(element);
  return () => {
    scrollerStack.remove(element);
  };
}
