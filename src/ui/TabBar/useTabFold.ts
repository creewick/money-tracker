import { useEffect, useState, type RefObject } from 'react';
import { TWO_COLUMNS_QUERY } from '../TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../useMediaQuery';
import { closeOnOutsidePress } from './closeOnOutsidePress';
import type { TabFold } from './TabFold';

type BarRef = RefObject<HTMLElement | null>;

export function useTabFold<T>(barRef: BarRef, onSelect: (id: T) => void): TabFold<T> {
  const [open, setOpen] = useState(false);
  const folded = useMediaQuery(TWO_COLUMNS_QUERY) && !open;
  useEffect(() => whileOpen(open, barRef.current, setOpen), [open, barRef]);
  const select = (id: T): void => {
    setOpen(folded);
    if (!folded) onSelect(id);
  };
  return { folded, onSelect: select };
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
