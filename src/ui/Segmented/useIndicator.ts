import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { placeIndicator } from './placeIndicator';

export function useIndicator(layoutKey: string): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    placeIndicator(ref.current);
  }, [layoutKey]);
  useEffect(() => followResizes(ref.current), []);
  return ref;
}

function followResizes(group: HTMLElement | null): (() => void) | undefined {
  if (group === null) return undefined;
  const observer = new ResizeObserver(() => {
    placeIndicator(group);
  });
  for (const element of [group, ...Array.from(group.children)]) observer.observe(element);
  return observer.disconnect.bind(observer);
}
