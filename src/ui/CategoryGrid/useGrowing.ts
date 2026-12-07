import { useLayoutEffect, type RefObject } from 'react';
import { prefersLessMotion } from '../prefersLessMotion';

const ROW_HEIGHT = '42px';
const TIMING = { duration: 320, easing: 'cubic-bezier(0.3, 0.8, 0.3, 1)' };

export function useGrowing(ref: RefObject<HTMLElement | null>, expanded: boolean): void {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!expanded || element === null || prefersLessMotion()) return;
    const height = [ROW_HEIGHT, `${String(element.scrollHeight)}px`];
    element.animate({ height }, TIMING);
  }, [ref, expanded]);
}
