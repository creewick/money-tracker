import { useLayoutEffect, useRef, type RefObject } from 'react';
import { scrollToItem } from './scrollToItem';

export function usePillPosition(
  strip: RefObject<HTMLElement | null>,
  index: number,
): RefObject<number> {
  const shown = useRef(index);
  useLayoutEffect(() => {
    shown.current = scrollToItem(strip.current, index);
  }, [strip, index]);
  return shown;
}
