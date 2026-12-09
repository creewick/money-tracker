import type { CSSProperties } from 'react';

const ARROW_HALF = 9;

export function hintArrowStyle(anchor: number | null): CSSProperties | undefined {
  if (anchor === null) return undefined;
  return { '--arrow-right': `calc(100% - ${String(anchor + ARROW_HALF)}px)` };
}
