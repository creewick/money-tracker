import { useLayoutEffect, useRef } from 'react';
import { markLines } from './markLines';

export function useLineNumbers(text: string): React.RefObject<HTMLParagraphElement | null> {
  const ref = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    markLines([...(ref.current?.querySelectorAll('span') ?? [])]);
  }, [text]);
  return ref;
}
