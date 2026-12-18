import { useLayoutEffect, useRef, type RefObject } from 'react';
import type { PillItem } from './PillItem';

type PillWidth = {
  holder: RefObject<HTMLDivElement | null>;
  sizer: RefObject<HTMLSpanElement | null>;
};

function applyWidth(holder: HTMLElement, width: number): void {
  holder.style.setProperty('--pill-width', `${String(width)}px`);
  holder.getBoundingClientRect();
  holder.setAttribute('data-ready', 'true');
}

export function usePillWidth(selected: PillItem | undefined): PillWidth {
  const holder = useRef<HTMLDivElement>(null);
  const sizer = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const width = sizer.current?.offsetWidth ?? 0;
    if (width > 0 && holder.current !== null) applyWidth(holder.current, width);
  }, [selected?.label, selected?.strong]);
  return { holder, sizer };
}
