import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { observeSize, type ElementSize } from './observeSize';

type Measured = { ref: RefObject<HTMLDivElement | null>; size: ElementSize };

export function useElementSize(): Measured {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 });
  useLayoutEffect(() => observeSize(ref.current, setSize), []);
  return { ref, size };
}
