import { useEffect, useState, type RefObject } from 'react';
import { FOLDED_TAB_BAR_QUERY } from './FOLDED_TAB_BAR_QUERY';
import { useDelayedOn } from '../useDelayedOn';
import { useMediaQuery } from '../useMediaQuery';
import { closeOnOutsidePress } from './closeOnOutsidePress';
import { TAB_FOLD_DELAY_MS } from './TAB_FOLD_DELAY_MS';
import type { TabFold } from './TabFold';

type BarRef = RefObject<HTMLElement | null>;

export function useTabFold<T>(barRef: BarRef, onSelect: (id: T) => void): TabFold<T> {
  const [open, setOpen] = useState(false);
  const folded = useFoldable() && !open;
  useEffect(() => whileOpen(open, barRef.current, setOpen), [open, barRef]);
  const select = (id: T): void => {
    setOpen(folded);
    if (!folded) onSelect(id);
  };
  return { folded, onSelect: select };
}

function useFoldable(): boolean {
  return useDelayedOn(useMediaQuery(FOLDED_TAB_BAR_QUERY), TAB_FOLD_DELAY_MS);
}

function whileOpen(
  open: boolean,
  bar: HTMLElement | null,
  setOpen: (open: boolean) => void,
): (() => void) | undefined {
  if (!open) return undefined;
  return closeOnOutsidePress(bar, () => {
    setOpen(false);
  });
}
