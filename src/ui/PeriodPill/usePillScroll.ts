import { useRef, type RefObject } from 'react';
import { usePillPosition } from './usePillPosition';
import { usePillSettle } from './usePillSettle';

export function usePillScroll(
  index: number,
  onIndex: (index: number) => void,
): RefObject<HTMLDivElement | null> {
  const strip = useRef<HTMLDivElement>(null);
  const shown = usePillPosition(strip, index);
  usePillSettle({ strip, shown, onIndex });
  return strip;
}
