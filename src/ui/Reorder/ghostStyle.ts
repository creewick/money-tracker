import type { CSSProperties } from 'react';
import type { DragState } from './DragState';

export function ghostStyle({ left, top, width, height }: DragState['rect']): CSSProperties {
  return { left, top, width, height };
}
