import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { watchScrollSettle } from './watchScrollSettle';

type Pager = RefObject<HTMLDivElement | null>;

export function useSnapPages(index: number, onPage: (index: number) => void): Pager {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    ref.current?.scrollTo({ left: index * ref.current.clientWidth });
  }, [index]);
  useEffect(() => watchScrollSettle(ref.current, onPage), [onPage]);
  return ref;
}
