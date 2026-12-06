import type { CSSProperties } from 'react';
import type { LinesBox } from './LinesBox';

export function linesBoxStyle({ left, width }: LinesBox, height: number): CSSProperties {
  return { left, width, height };
}
