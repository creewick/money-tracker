import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { keepPageOnResize } from './keepPageOnResize';
import { watchScrollSettle } from './watchScrollSettle';

type Pager = RefObject<HTMLDivElement | null>;

export function useSnapPages(index: number, onPage: (index: number) => void): Pager {
  const ref = useRef<HTMLDivElement>(null);
  const current = useRef(index);
  useLayoutEffect(() => {
    current.current = scrollToPage(ref.current, index);
  }, [index]);
  useEffect(() => keepPageOnResize(ref.current, () => current.current), []);
  useEffect(() => watchScrollSettle(ref.current, onPage), [onPage]);
  return ref;
}

function scrollToPage(element: HTMLElement | null, index: number): number {
  element?.scrollTo({ left: index * element.clientWidth });
  return index;
}
